<?php

namespace App\Http\Controllers;

use App\Models\Activity;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class AnalyticsController extends Controller
{
    public function index()
    {
        $this->authorize('view analytics');

        $user = auth()->user();
        $activeTeamId = session('active_team_id');

        $teamIds = ($activeTeamId && $user->teams->contains($activeTeamId))
            ? [$activeTeamId]
            : $user->teams->pluck('id')->toArray();

        $byDay = Activity::whereIn('team_id', $teamIds)
            ->select(DB::raw('DATE(occurred_at) as date'), DB::raw('count(*) as total'))
            ->groupBy('date')
            ->orderBy('date')
            ->pluck('total', 'date');

        return Inertia::render('Analytics/Index', ['byDay' => $byDay]);
    }
}
