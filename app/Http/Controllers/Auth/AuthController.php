<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\Consents\ConsentEvent;
use App\Models\Consents\UserConsent;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Validator;
use Illuminate\Validation\Rule;

class AuthController extends Controller
{
    public function signup(Request $request)
    {
        // ✅ LOG الـ request الأول للتشخيص
        Log::info('Signup request data:', $request->all());

        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:users,email',
            'password' => 'required|min:8|regex:/^(?=.*[0-9]).*$/|confirmed',
            'password_confirmation' => 'required|min:8', // 👈 إضافة صريحة
            'language' => ['nullable', Rule::in(['ar', 'en'])],
            'city' => 'nullable|string|max:100',
            'terms_accepted' => 'required|accepted',
            'privacy_accepted' => 'required|accepted',
        ], [
            'email.unique' => 'هذا البريد مسجل مسبقاً. سجّل دخول.',
            'password.min' => 'كلمة المرور لازم تكون 8 أحرف على الأقل.',
            'password.regex' => 'كلمة المرور لازم تحتوي رقم واحد على الأقل.',
            'password.confirmed' => 'تأكيد كلمة المرور غير متطابق.',
            'password_confirmation.required' => 'تأكيد كلمة المرور مطلوب.',
            'terms_accepted.required' => 'لازم توافق على الشروط والأحكام.',
            'privacy_accepted.required' => 'لازم توافق على سياسة الخصوصية.',
        ]);

        if ($validator->fails()) {
            Log::warning('Validation failed:', $validator->errors()->toArray());
            return response()->json([
                'success' => false,
                'message' => 'بيانات غير صحيحة',
                'errors' => $validator->errors()
            ], 422);
        }

        // ✅ Rollback transaction لضمان الاتساق
        return DB::transaction(function () use ($request) {
            try {
                // 1. إنشاء المستخدم ✅
                $user = User::create([
                    'name' => $request->name,
                    'email' => $request->email,
                    'password' => Hash::make($request->password),
                    'language' => $request->language ?? 'ar',
                    'city' => $request->city,
                ]);

                Log::info('User created successfully: ' . $user->id);

                // 2. Session ID ✅
                $sessionId = $user->generateSessionId();
                Log::info('Session ID generated: ' . $sessionId);

                // 3. Consent Record ✅ (مع error handling)
                try {
                    $consent = UserConsent::create([
                        'user_id' => $user->id,
                        'session_id' => $sessionId,
                        'terms_accepted' => true,
                        'terms_accepted_at' => now(),
                        'privacy_accepted' => true,
                        'privacy_accepted_at' => now(),
                        'cookies_analytics' => false,
                        'cookies_marketing' => false,
                        'ip_address' => $request->ip(),
                        'user_agent' => $request->userAgent(),
                        'terms_version' => '1.0',
                        'privacy_version' => '1.0',
                    ]);
                    Log::info('Consent created: ' . $consent->id);
                } catch (\Exception $consentException) {
                    Log::warning('Consent creation failed, continuing: ' . $consentException->getMessage());
                }

                // 4. Event log ✅ (مع error handling)
                try {
                    ConsentEvent::log($user->id, $sessionId, 'signup_success', [
                        'email' => $user->email,
                    ], $request->ip());
                    Log::info('Consent event logged');
                } catch (\Exception $eventException) {
                    Log::warning('Event logging failed, continuing: ' . $eventException->getMessage());
                }

                // 5. Token ✅
                $user->tokens()->delete(); // امسح التوكنز القديمة
                $token = $user->createToken('auth-token')->plainTextToken;
                Log::info('Token created for user: ' . $user->id);

                // 6. Consent object آمن ✅
                $consentData = [
                    'has_full_consent' => true,
                    'cookies_analytics' => false,
                    'cookies_marketing' => false
                ];

                return response()->json([
                    'success' => true,
                    'message' => 'تم إنشاء الحساب بنجاح',
                    'data' => [
                        'user' => $user->makeHidden(['password']),
                        'token' => $token,
                        'session_id' => $sessionId,
                        'consent' => $consentData
                    ]
                ], 201);

            } catch (\Exception $e) {
                Log::error('Signup Error inside transaction: ' . $e->getMessage());
                Log::error('Stack trace: ' . $e->getTraceAsString());
                throw $e; // إعادة رمي الخطأ للـ transaction
            }
        });
    }

    public function login(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'email' => 'required|email',
            'password' => 'required|min:8',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'بيانات غير صحيحة',
                'errors' => $validator->errors()
            ], 422);
        }

        if (!Auth::attempt($request->only('email', 'password'))) {
            return response()->json([
                'success' => false,
                'message' => 'البريد أو كلمة المرور غير صحيحة'
            ], 401);
        }

        $user = Auth::user();
        $sessionId = $user->generateSessionId();
        $user->tokens()->delete();
        $token = $user->createToken('auth-token')->plainTextToken;

        return response()->json([
            'success' => true,
            'message' => 'تم تسجيل الدخول بنجاح',
            'data' => [
                'user' => $user->makeHidden(['password']),
                'token' => $token,
                'session_id' => $sessionId,
            ]
        ]);
    }

    public function logout(Request $request)
    {
        $user = $request->user();
        if ($user) {
            $user->currentAccessToken()->delete();
        }

        return response()->json([
            'success' => true,
            'message' => 'تم تسجيل الخروج بنجاح'
        ]);
    }
}
