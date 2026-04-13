<?php

namespace App\Listeners;

use App\Events\ActivityCreated;
use App\Services\DiscordService;

class SendDiscordNotification
{
    public function handle(ActivityCreated $event): void
    {
        $team = $event->activity->team;
        $webhook = $team?->discord_webhook_url ?? config('services.discord.webhook_url');
        if (!$webhook) return;
        $teamName = $team?->name ?? 'General';
        app(DiscordService::class)->send($webhook, $event->activity->message ?? 'New activity', $teamName);
    }
}
