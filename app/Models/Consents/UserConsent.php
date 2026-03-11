<?php

namespace App\Models\Consents;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Carbon\Carbon;
use App\Models\User;

class UserConsent extends Model
{
    use HasFactory;

    protected $table = 'user_consents';

    protected $fillable = [
        'user_id',
        'session_id',
        'terms_accepted',
        'terms_accepted_at',
        'privacy_accepted',
        'privacy_accepted_at',
        'cookies_analytics',
        'cookies_marketing',
        'ip_address',
        'user_agent',
        'terms_version',
        'privacy_version',
    ];

    protected $casts = [
        'terms_accepted' => 'boolean',
        'privacy_accepted' => 'boolean',
        'cookies_analytics' => 'boolean',
        'cookies_marketing' => 'boolean',
        'terms_accepted_at' => 'datetime',
        'privacy_accepted_at' => 'datetime',
    ];

    protected $appends = ['has_full_consent'];

    // علاقة مع المستخدم
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    // هل المستخدم وافق على كل المطلوب؟
    public function getHasFullConsentAttribute()
    {
        return $this->terms_accepted && $this->privacy_accepted;
    }

    // هل المستخدم وافق على Analytics?
    public function canTrackAnalytics()
    {
        return $this->cookies_analytics;
    }

    // هل المستخدم وافق على Marketing?
    public function canTrackMarketing()
    {
        return $this->cookies_marketing;
    }

    // تحديث موافقة الشروط
    public function acceptTerms()
    {
        $this->update([
            'terms_accepted' => true,
            'terms_accepted_at' => now(),
        ]);
    }

    // تحديث موافقة الخصوصية
    public function acceptPrivacy()
    {
        $this->update([
            'privacy_accepted' => true,
            'privacy_accepted_at' => now(),
        ]);
    }
}