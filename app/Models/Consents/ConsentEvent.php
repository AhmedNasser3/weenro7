<?php

namespace App\Models\Consents;

use App\Models\User;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ConsentEvent extends Model
{
    use HasFactory;

    protected $table = 'consent_events';

    protected $fillable = [
        'user_id',
        'session_id',
        'event_name',
        'event_data',
        'ip_address',
    ];

    protected $casts = [
        'event_data' => 'array',
    ];

    // أحداث مهمة
    public const EVENTS = [
        'signup_start',
        'signup_success',
        'login_success',
        'consent_terms_accepted',
        'consent_privacy_accepted',
        'consent_cookies_saved',
        'consent_cookies_reset',
        'login_failed',
        'view_home',
        'view_discover',
        'search_place',
        'filter_applied',
        'view_place',
        'save_place',
        'view_trips',
        'view_trip',
        'start_custom_trip',
        'submit_custom_trip',
        'create_ticket',
        'click_whatsapp',
        'click_call',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    // تسجيل حدث جديد
    public static function log($userId, $sessionId, $eventName, $data = [], $ip = null)
    {
        // التأكد من أن الحدث موجود في القائمة
        if (!in_array($eventName, self::EVENTS)) {
            return false;
        }

        return self::create([
            'user_id' => $userId,
            'session_id' => $sessionId,
            'event_name' => $eventName,
            'event_data' => $data,
            'ip_address' => $ip,
        ]);
    }
}