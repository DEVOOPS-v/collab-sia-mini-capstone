<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        // Add owner_id and invite_code to teams
        Schema::table('teams', function (Blueprint $table) {
            if (!Schema::hasColumn('teams', 'owner_id')) {
                $table->foreignId('owner_id')->after('name')->constrained('users');
            }
            if (!Schema::hasColumn('teams', 'invite_code')) {
                $table->string('invite_code')->unique()->after('owner_id');
            }
        });

        // Remove the old `team_id` from users (if exists)
        if (Schema::hasColumn('users', 'team_id')) {
            Schema::table('users', function (Blueprint $table) {
                $table->dropForeign(['team_id']);
                $table->dropColumn('team_id');
            });
        }

        // Add team_id to activities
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
            $table->dropColumn(['owner_id', 'invite_code']);
        });
        Schema::table('users', function (Blueprint $table) {
            $table->foreignId('team_id')->nullable()->constrained();
        });
        Schema::table('activities', function (Blueprint $table) {
            $table->dropForeign(['team_id']);
            $table->dropColumn('team_id');
        });
    }
};
