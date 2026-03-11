<?php

namespace App\Http\Controllers\Consents;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use App\Models\Consents\UserConsent;
use App\Models\Consents\ConsentEvent;
use Illuminate\Support\Facades\Auth;

class ConsentController extends Controller
{
    /**
     * حفظ تفضيلات الكوكيز (Analytics + Marketing)
     */
    public function saveCookies(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'cookies_analytics' => 'boolean',
            'cookies_marketing' => 'boolean',
            'session_id' => 'required|string',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'بيانات غير صحيحة'
            ], 422);
        }

        $data = $validator->validated();
        $sessionId = $data['session_id'];

        // البحث عن consent record للـ session الحالي
        $consent = UserConsent::where('session_id', $sessionId)->first();

        if (!$consent) {
            return response()->json([
                'success' => false,
                'message' => 'جلسة غير موجودة'
            ], 404);
        }

        // تحديث تفضيلات الكوكيز
        $consent->update([
            'cookies_analytics' => $data['cookies_analytics'] ?? false,
            'cookies_marketing' => $data['cookies_marketing'] ?? false,
        ]);

        // تسجيل الحدث
        ConsentEvent::log(
            $consent->user_id,
            $sessionId,
            'consent_cookies_saved',
            [
                'analytics' => $data['cookies_analytics'] ?? false,
                'marketing' => $data['cookies_marketing'] ?? false,
            ],
            $request->ip()
        );

        return response()->json([
            'success' => true,
            'message' => 'تم حفظ تفضيلاتك. بإمكانك تغييرها لاحقاً من الإعدادات.',
            'data' => [
                'analytics' => $consent->fresh()->cookies_analytics,
                'marketing' => $consent->fresh()->cookies_marketing,
            ]
        ]);
    }

    /**
     * قبول الشروط والأحكام (Mandatory)
     */
    public function acceptTerms(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'session_id' => 'required|string',
            'terms_accepted' => 'required|accepted',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'لازم توافق على الشروط والأحكام للمتابعة.'
            ], 422);
        }

        $sessionId = $request->session_id;

        // البحث عن consent record
        $consent = UserConsent::where('session_id', $sessionId)->first();

        if (!$consent) {
            return response()->json([
                'success' => false,
                'message' => 'جلسة غير موجودة'
            ], 404);
        }

        // تحديث موافقة الشروط
        $consent->acceptTerms();

        // تسجيل الحدث
        ConsentEvent::log(
            $consent->user_id,
            $sessionId,
            'consent_terms_accepted',
            ['terms_version' => $consent->terms_version],
            $request->ip()
        );

        return response()->json([
            'success' => true,
            'message' => 'تم قبول الشروط والأحكام بنجاح',
            'data' => ['has_full_consent' => $consent->fresh()->has_full_consent]
        ]);
    }

    /**
     * الحصول على حالة الموافقات لجلسة معينة
     */
    public function getConsentStatus(Request $request)
    {
        $sessionId = $request->query('session_id') ?? $request->session()->getId();

        $consent = UserConsent::where('session_id', $sessionId)->first();

        if (!$consent) {
            return response()->json([
                'success' => true,
                'data' => [
                    'terms_accepted' => false,
                    'privacy_accepted' => false,
                    'cookies_analytics' => false,
                    'cookies_marketing' => false,
                    'has_full_consent' => false,
                ]
            ]);
        }

        return response()->json([
            'success' => true,
            'data' => $consent->only([
                'terms_accepted',
                'privacy_accepted',
                'cookies_analytics',
                'cookies_marketing',
                'has_full_consent'
            ])
        ]);
    }

    /**
     * تحديث موافقة الخصوصية فقط
     */
    public function acceptPrivacy(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'session_id' => 'required|string',
            'privacy_accepted' => 'required|accepted',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'لازم توافق على سياسة الخصوصية.'
            ], 422);
        }

        $sessionId = $request->session_id;
        $consent = UserConsent::where('session_id', $sessionId)->first();

        if (!$consent) {
            return response()->json([
                'success' => false,
                'message' => 'جلسة غير موجودة'
            ], 404);
        }

        $consent->acceptPrivacy();

        ConsentEvent::log(
            $consent->user_id,
            $sessionId,
            'consent_privacy_accepted',
            ['privacy_version' => $consent->privacy_version],
            $request->ip()
        );

        return response()->json([
            'success' => true,
            'message' => 'تم قبول سياسة الخصوصية بنجاح',
            'data' => ['has_full_consent' => $consent->fresh()->has_full_consent]
        ]);
    }

    /**
     * إعادة تعيين تفضيلات الكوكيز (للـ Settings page)
     */
    public function resetCookies(Request $request)
    {
        $user = Auth::user();

        if (!$user) {
            return response()->json(['success' => false, 'message' => 'غير مسجل دخول'], 401);
        }

        $sessionId = $request->session_id ?? $user->generateSessionId();

        $consent = UserConsent::updateOrCreate(
            ['user_id' => $user->id, 'session_id' => $sessionId],
            [
                'cookies_analytics' => false,
                'cookies_marketing' => false,
            ]
        );

        ConsentEvent::log(
            $user->id,
            $sessionId,
            'consent_cookies_reset',
            [],
            $request->ip()
        );

        return response()->json([
            'success' => true,
            'message' => 'تم إعادة تعيين تفضيلات الكوكيز'
        ]);
    }
}