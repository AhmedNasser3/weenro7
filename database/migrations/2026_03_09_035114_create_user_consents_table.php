<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
   // database/migrations/xxxx_create_user_consents_table.php
Schema::create('user_consents', function (Blueprint $table) {
    $table->id(); // consent_id
    $table->foreignId('user_id')->constrained()->onDelete('cascade');
    $table->string('session_id')->unique(); // session_id
    $table->boolean('terms_accepted')->default(false);
    $table->timestamp('terms_accepted_at')->nullable();
    $table->boolean('privacy_accepted')->default(false);
    $table->timestamp('privacy_accepted_at')->nullable();
    $table->boolean('cookies_analytics')->default(false);
    $table->boolean('cookies_marketing')->default(false);
    $table->string('ip_address', 45)->nullable();
    $table->text('user_agent')->nullable();
    $table->string('terms_version')->default('1.0');
    $table->string('privacy_version')->default('1.0');
    $table->timestamps();

    $table->index(['user_id', 'session_id']);
    $table->index('terms_accepted');
});

    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('user_consents');
    }
};