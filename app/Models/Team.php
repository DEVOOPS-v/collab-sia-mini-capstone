<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class Team extends Model
{
    protected $fillable = [
        'name',
        'owner_id',
        'invite_code',
        'repo_full_name',
        'discord_webhook_url'
    ];

    protected static function booted()
    {
        static::creating(function ($team) {
            $team->invite_code = $team->invite_code ?? Str::random(8);
        });
    }

    public function owner()
    {
        return $this->belongsTo(User::class, 'owner_id');
    }

    /**
     * All users associated with the team (both pending and active).
     */
    public function members()
    {
        return $this->belongsToMany(User::class)
            ->withPivot('status', 'role') // Tracks 'pending' or 'active'
            ->withTimestamps();
    }

    /**
     * Users who have accepted the invitation.
     */
    /**
     * Users who have accepted the invitation.
     */
    public function activeMembers()
    {
        return $this->members()
            ->wherePivot('status', 'active')
            ->withPivot('role'); // Add this!
    }

    /**
     * Users who have been invited but haven't accepted yet.
     */
    public function pendingInvites()
    {
        return $this->members()
            ->wherePivot('status', 'pending')
            ->withPivot('role'); // Add this!
    }

    public function activities()
    {
        return $this->hasMany(Activity::class);
    }

    public function isManagedBy(User $user)
    {
        return $this->owner_id === $user->id || $user->hasRole('admin');
    }
}
