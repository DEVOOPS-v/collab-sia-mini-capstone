<?php

namespace App\Http\Controllers;

use App\Models\Activity;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        $user = auth()->user();
        $teamIds = $user->teams->pluck('id');
        $activities = Activity::with('user', 'team')
            ->whereIn('team_id', $teamIds)
            ->latest()
            ->limit(50)
            ->get();

        return Inertia::render('Dashboard', ['activities' => $activities]);
    }
}
