<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;

class DiscordService
{
    public function send(string $webhookUrl, string $message, string $teamName): void
    {
        if (!$webhookUrl) return;
        Http::post($webhookUrl, [
            'embeds' => [[
                'title' => "Collab - {$teamName}",
                'description' => $message,
                'color' => 0x5865F2,
                'timestamp' => now()->toIso8601String(),
            ]]
        ]);
    }
}
