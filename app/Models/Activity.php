<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Activity extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'team_id',
        'type',
        'message',
        'payload',
        'occurred_at'
    ];

    protected $casts = [
        'payload' => 'array',
        'occurred_at' => 'datetime',
    ];

    /**
     * Auto-fill occurred_at if not provided
     */
    protected static function booted()
    {
        static::creating(function ($activity) {
            if (!$activity->occurred_at) {
                $activity->occurred_at = now();
            }
        });
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function team()
    {
        return $this->belongsTo(Team::class);
    }
}
