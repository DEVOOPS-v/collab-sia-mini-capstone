<?php

namespace App\Services;

class GitHubWebhookParser
{
    public function parse(string $event, array $payload, ?string $repoName = null): array
    {
        $message = '';
        switch ($event) {
            case 'push':
                $pusher = $payload['pusher']['name'] ?? 'unknown';
                $commits = count($payload['commits'] ?? []);
                $repo = $repoName ?? $payload['repository']['full_name'] ?? 'unknown';
                $message = "{$pusher} pushed {$commits} commit(s) to {$repo}";
                break;
            case 'issues':
                $action = $payload['action'] ?? 'unknown';
                $user = $payload['issue']['user']['login'] ?? 'unknown';
                $title = $payload['issue']['title'] ?? 'untitled';
                $message = "{$user} {$action} issue: {$title}";
                break;
            case 'pull_request':
                $action = $payload['action'] ?? 'unknown';
                $user = $payload['pull_request']['user']['login'] ?? 'unknown';
                $title = $payload['pull_request']['title'] ?? 'untitled';
                $message = "{$user} {$action} pull request: {$title}";
                break;
            default:
                $message = "GitHub event: {$event}";
        }
        return [
            'type' => $event,
            'message' => $message,
            'payload' => $payload,
            'occurred_at' => now(),
        ];
    }
}
