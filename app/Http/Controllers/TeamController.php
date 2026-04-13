<?php

namespace App\Http\Controllers;

use App\Models\Team;
use App\Models\User;
use App\Models\Activity;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\DB;
use Illuminate\Foundation\Auth\Access\AuthorizesRequests;
use App\Notifications\TeamInvitationNotification;
use App\Notifications\InvitationAcceptedNotification;
use App\Events\ActivityCreated;

class TeamController extends Controller
{
    use AuthorizesRequests;

    public function index()
    {
        $user = auth()->user();

        return Inertia::render('Teams/Index', [
            'teams' => $user->teams()
                ->where('owner_id', '!=', $user->id)
                ->with('owner')
                ->withCount('members')
                ->get(),

            'ownedTeams' => $user->ownedTeams()
                ->withCount('members')
                ->get(),
        ]);
    }

    public function create()
    {
        return Inertia::render('Teams/Create');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255|unique:teams,name',
        ]);

        $team = DB::transaction(function () use ($validated) {
            $team = auth()->user()->ownedTeams()->create($validated);

            $team->members()->syncWithoutDetaching([
                auth()->id() => [
                    'status' => 'active',
                    'role' => 'System Lead'
                ]
            ]);

            return $team;
        });

        return redirect()->route('teams.show', $team)
            ->with('message', "Unit '{$team->name}' has been established.");
    }

    public function show(Team $team)
    {
        // 1. Get the members
        $activeMembers = $team->activeMembers()->get();
        $pendingMembers = $team->pendingInvites()->get();

        // 2. DEBUG BLOCK: This will stop the page and show you the data
        // Remove this block once you've inspected the output
        // dd([
        //     'Team_Name' => $team->name,
        //     'Owner_ID' => $team->owner_id,
        //     'Auth_User_ID' => auth()->id(),
        //     'Active_Members_Count' => $activeMembers->count(),
        //     'Active_Members_Data' => $activeMembers->toArray(), // Look for 'pivot' key here
        //     'Pending_Members_Count' => $pendingMembers->count(),
        //     'Raw_All_Members' => $team->members()->get()->toArray(), // Total records in team_user table
        // ]);

        // --- Original Logic Below (Will not be reached while dd() is active) ---

        $activities = $team->activities()->with('user')->latest()->limit(50)->get();
        $pushCount = $team->activities()->where('type', 'push')->count();
        $goal = 50;
        $progress = min(100, ($pushCount / $goal) * 100);

        return Inertia::render('Teams/Show', [
            'team' => $team->load('owner'),
            'members' => $activeMembers,
            'pendingMembers' => $pendingMembers,
            'activities' => $activities,
            'isOwner' => $team->owner_id === auth()->id(),
            'pushCount' => $pushCount,
            'progress' => $progress,
        ]);
    }
    public function edit(Team $team)
    {
        return Inertia::render('Teams/Edit', ['team' => $team]);
    }

    public function update(Request $request, Team $team)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255|unique:teams,name,' . $team->id,
            'repo_full_name' => 'nullable|string|max:255',
            'discord_webhook_url' => 'nullable|url',
        ]);

        $team->update($validated);

        return redirect()->route('teams.show', $team)
            ->with('success', 'Unit configurations updated.');
    }

    public function destroy(Team $team)
    {
        $teamName = $team->name;
        $team->delete();

        return redirect()->route('teams.index')
            ->with('success', "Unit '{$teamName}' decommissioned.");
    }

    /**
     * GET: Render the add member page/modal
     */
    public function addMemberForm(Team $team)
    {
        $this->authorize('update', $team);

        return Inertia::render('Teams/AddMember', [
            'team' => $team
        ]);
    }

    /**
     * POST: Handle the invitation logic
     */
    public function addMember(Request $request, Team $team)
    {
        $this->authorize('update', $team);

        $validated = $request->validate([
            'email' => 'required|email|exists:users,email',
            'role' => 'required|string|max:50',
        ]);

        $user = User::where('email', $validated['email'])->first();

        if ($user->id === $team->owner_id) {
            return back()->withErrors(['email' => 'Owner is already Lead.']);
        }

        $team->members()->syncWithoutDetaching([
            $user->id => [
                'status' => 'pending',
                'role' => $validated['role']
            ]
        ]);

        $user->notify(new TeamInvitationNotification($team));

        return redirect()->route('teams.show', $team)
            ->with('success', "Invitation sent to {$user->email}.");
    }

    public function switchTeam(Request $request, Team $team)
    {
        // Ensure user belongs to the team they are switching to
        if (!$request->user()->teams->contains($team)) {
            abort(403);
        }

        // Logic for setting session or updating 'current_team_id'
        $request->user()->update(['current_team_id' => $team->id]);

        return redirect()->route('teams.show', $team)
            ->with('success', "Switched to unit: {$team->name}");
    }

    public function acceptInvite(Team $team)
    {
        $user = auth()->user();

        $team->members()->updateExistingPivot($user->id, [
            'status' => 'active'
        ]);

        $user->unreadNotifications()
            ->where('data->team_id', $team->id)
            ->each(fn($n) => $n->markAsRead());

        $activity = Activity::create([
            'team_id' => $team->id,
            'user_id' => $user->id,
            'message' => "{$user->name} has joined the unit.",
            'type' => 'member_joined',
        ]);

        broadcast(new ActivityCreated($team, $activity->load('user')))->toOthers();
        $team->owner->notify(new InvitationAcceptedNotification($team, $user));

        return redirect()->route('teams.show', $team->id)
            ->with('success', "You have joined {$team->name}.");
    }

    public function removeMember(Team $team, User $member)
    {
        $this->authorize('update', $team);

        if ($member->id === $team->owner_id) {
            return back()->with('error', 'Cannot remove the owner.');
        }

        $team->members()->detach($member->id);

        return back()->with('success', "Personnel removed.");
    }
}
