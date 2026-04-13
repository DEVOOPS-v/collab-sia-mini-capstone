<?php

namespace App\Events;

use App\Models\Activity;
use Illuminate\Broadcasting\Channel;
use Illuminate\Contracts\Broadcasting\ShouldBroadcast;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class ActivityCreated implements ShouldBroadcast
{
    use Dispatchable, SerializesModels;

    public $activity;

    public function __construct(Activity $activity)
    {
        // We ensure the user relation is loaded so the name shows up in the feed
        $this->activity = $activity->relationLoaded('user') ? $activity : $activity->load('user');
    }

    public function broadcastOn()
    {
        if ($this->activity->team_id) {
            return new Channel("team.{$this->activity->team_id}");
        }
        return new Channel('activities');
    }

    public function broadcastAs()
    {
        return 'activity.created';
    }

    public function broadcastWith()
    {
        return [
            'id' => $this->activity->id,
            'type' => $this->activity->type,
            'message' => $this->activity->message,
            'user' => [
                'name' => $this->activity->user?->name ?? 'System'
            ],
            // Use created_at as a fallback if occurred_at is missing
            'occurred_at' => ($this->activity->occurred_at ?? $this->activity->created_at)->toISOString(),
        ];
    }
}
