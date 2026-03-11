<?php

use App\Http\Controllers\Consents\ConsentController;
use Illuminate\Support\Facades\Route;

// =========================================
// 1. Consent Routes (عام - لكل الزوار)
// =========================================
Route::prefix('consent')->name('consent.')->group(function () {
    Route::get('/status', [ConsentController::class, 'getConsentStatus']);
    Route::post('/terms', [ConsentController::class, 'acceptTerms']);
    Route::post('/privacy', [ConsentController::class, 'acceptPrivacy']);
    Route::post('/cookies', [ConsentController::class, 'saveCookies']);
});
