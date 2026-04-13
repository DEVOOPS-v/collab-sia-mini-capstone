<?php

namespace App\Listeners;

use App\Events\ActivityCreated;
use App\Services\GoogleSheetsService;

class AppendToGoogleSheet
{
    public function handle(ActivityCreated $event): void
    {
        $a = $event->activity;
        app(GoogleSheetsService::class)->appendRow([
            $a->occurred_at->toDateTimeString(),
            $a->type,
            $a->user?->name ?? 'GitHub',
            $a->team?->name ?? 'No Team',
            $a->message,
        ]);
    }
}
