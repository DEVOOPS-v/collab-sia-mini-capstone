<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up()
    {
        Schema::create('activities', function (Blueprint $table) {
            $table->id();
            // Connects the activity to the user who did it
            $table->foreignId('user_id')->nullable()->constrained()->nullOnDelete();

            // CRITICAL: Connects the activity to the specific team/project
            $table->foreignId('team_id')->constrained()->cascadeOnDelete();

            $table->string('type'); // e.g., 'member_joined', 'push', 'task_completed'
            $table->string('message')->nullable();
            $table->json('payload')->nullable(); // Made nullable for simple messages

            // The time the event actually happened
            $table->timestamp('occurred_at')->useCurrent();

            $table->timestamps();
        });
    }

    public function down()
    {
        Schema::dropIfExists('activities');
    }
};
