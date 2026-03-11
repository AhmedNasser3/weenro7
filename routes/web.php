<?php

use App\Http\Controllers\Auth\AuthController;
use App\Http\Controllers\Consents\ConsentController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/{path?}', function (Request $request) {
    return view('app');
})->where('path', '.*');

// =========================================
// 2. Auth Routes (غير مسجلين)
// =========================================
Route::prefix('auth')->middleware('guest')->group(function () {
    Route::post('/signup', [AuthController::class, 'signup']);
    Route::post('/login', [AuthController::class, 'login']);
    Route::post('/forgot-password', [AuthController::class, 'forgotPassword']);
    Route::post('/reset-password', [AuthController::class, 'resetPassword']);
});

// =========================================
// 3. Protected Auth Routes (مسجلين)
// =========================================
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/auth/logout', [AuthController::class, 'logout']);

    // Reset cookies للمستخدمين المسجلين فقط
    Route::prefix('consent')->name('consent.')->group(function () {
        Route::post('/cookies/reset', [ConsentController::class, 'resetCookies']);
    });
});
