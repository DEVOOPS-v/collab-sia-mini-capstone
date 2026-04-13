<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('teams', function (Blueprint $table) {
            $table->id();
            $table->string('name')->unique();
            $table->foreignId('owner_id')->constrained('users')->onDelete('cascade');
            $table->string('invite_code')->unique();

            // Collaboration & Integration Fields
            $table->string('repo_full_name')->nullable(); // e.g., "laravel/framework"
            $table->string('discord_webhook_url')->nullable();

            $table->timestamps();
        });
    }

    public function down(): void
    {

        Schema::dropIfExists('teams');
    }
};
