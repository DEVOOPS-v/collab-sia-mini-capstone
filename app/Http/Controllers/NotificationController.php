<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class NotificationController extends Controller
{
    /**
     * Accept a team invitation.
     */
    public function accept($id)
    {
        // 1. Locate the specific notification
        $notification = auth()->user()->notifications()->findOrFail($id);
        $teamId = $notification->data['team_id'] ?? null;

        if (!$teamId) {
            return back()->with('error', 'Invalid invitation data.');
        }

        // 2. Automate the pivot update using a transaction
        DB::transaction(function () use ($notification, $teamId) {

            // Check if the user is currently attached to this team as 'pending'
            $isPending = auth()->user()->teams()
                ->where('teams.id', $teamId)
                ->wherePivot('status', 'pending')
                ->exists();

            if ($isPending) {
                // Update the pivot table status to 'active'
                // This replaces the manual Tinker command: $team->members()->updateExistingPivot(...)
                auth()->user()->teams()->updateExistingPivot($teamId, [
                    'status' => 'active'
                ]);
            }

            // Mark notification as read so it clears from the UI/Toasts
            $notification->markAsRead();
        });

        // Change this return statement:
        return redirect()->route('teams.show', $teamId)
            ->with('message', 'Successfully joined the team!')
            ->with('showWelcomeModal', true);
    }

    /**
     * Decline a team invitation.
     */
    public function decline($id)
    {
        $notification = auth()->user()->notifications()->findOrFail($id);

        // To decline, we simply clear the notification. 
        // Note: The pivot record remains 'pending' unless you choose to delete it here.
        $notification->markAsRead();

        return back()->with('message', 'Invitation declined.');
    }
}
