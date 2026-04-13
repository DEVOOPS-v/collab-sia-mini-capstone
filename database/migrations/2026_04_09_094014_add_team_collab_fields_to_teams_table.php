<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up()
    {
        Schema::table('teams', function (Blueprint $table) {
            if (!Schema::hasColumn('teams', 'owner_id')) {
                $table->foreignId('owner_id')->after('name')->constrained('users');
            }
            if (!Schema::hasColumn('teams', 'invite_code')) {
                $table->string('invite_code')->unique()->after('owner_id');
            }
            if (!Schema::hasColumn('teams', 'repo_full_name')) {
                $table->string('repo_full_name')->nullable()->after('name');
            }
            if (!Schema::hasColumn('teams', 'discord_webhook_url')) {
                $table->string('discord_webhook_url')->nullable()->after('repo_full_name');
            }
        });

        if (!Schema::hasColumn('activities', 'team_id')) {
            Schema::table('activities', function (Blueprint $table) {
                $table->foreignId('team_id')->nullable()->after('user_id')->constrained()->nullOnDelete();
            });
        }
    }
    public function down()
    {
        Schema::table('teams', function (Blueprint $table) {
            $table->dropForeign(['owner_id']);
            $table->dropColumn(['owner_id', 'invite_code', 'repo_full_name', 'discord_webhook_url']);
        });
        Schema::table('activities', function (Blueprint $table) {
            $table->dropForeign(['team_id']);
            $table->dropColumn('team_id');
        });
    }
};
