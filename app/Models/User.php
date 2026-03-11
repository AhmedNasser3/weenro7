<?php

namespace App\Models;

use App\Models\Consents\UserConsent;
use App\Models\Consents\ConsentEvent;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;
use Illuminate\Support\Str;

class User extends Authenticatable
{
    use HasApiTokens, HasFactory, Notifiable;  // ✅ Sanctum جاهز

    protected $fillable = [
        'name',
        'email',
        'password',
        'language',
        'city',
        'email_verified_at',
        'api_token',  // 👈 أضف للـ custom token system
    ];

    protected $hidden = [
        'password',
        'remember_token',
        'api_token',  // 👈 أضف للأمان
    ];

    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
            'language' => 'string',
            'api_token' => 'string',
        ];
    }

    // علاقات الموافقات ✅
    public function consents()
    {
        return $this->hasMany(UserConsent::class);
    }

    public function consentEvents()
    {
        return $this->hasMany(ConsentEvent::class);
    }

    public function latestConsent()
    {
        return $this->hasOne(UserConsent::class)->latestOfMany();
    }

    // إنشاء session_id جديد ✅
    public function generateSessionId()
    {
        return Str::uuid()->toString();
    }
}