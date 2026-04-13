<?php

namespace App\Http\Controllers;

use App\Events\ActivityCreated;
use App\Models\Activity;
use App\Models\Team;
use App\Services\GitHubWebhookParser;
use Illuminate\Http\Request;

class WebhookController extends Controller
{
    public function handleGitHub(Request $request)
    {
        $signature = $request->header('X-Hub-Signature-256');
        $secret = config('services.github.webhook_secret');
        $payload = $request->getContent();
        $computed = 'sha256=' . hash_hmac('sha256', $payload, $secret);

        if (!hash_equals($computed, $signature)) {
            return response()->json(['error' => 'Invalid signature'], 401);
        }

        $event = $request->header('X-GitHub-Event');
        $data = $request->all();
        $repoName = $data['repository']['full_name'] ?? null;

        $team = null;
        if ($repoName) {
            $team = Team::where('repo_full_name', $repoName)->first();
            if (!$team) {
                $team = Team::where('name', $repoName)->first(); // fallback
            }
        }

        $parser = new GitHubWebhookParser();
        $activityData = $parser->parse($event, $data, $repoName);
        $activityData['team_id'] = $team?->id;

        $activity = Activity::create($activityData);
        event(new ActivityCreated($activity));

        return response()->json(['status' => 'ok']);
    }
}
