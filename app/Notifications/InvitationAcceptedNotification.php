<?php

namespace App\Notifications;

use App\Models\Team;
use App\Models\User;
use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class InvitationAcceptedNotification extends Notification
{
    use Queueable;

    // We pass the Team and the User who joined into the constructor
    public function __construct(protected Team $team, protected User $user) {}

    /**
     * Get the notification's delivery channels.
     */
    public function via(object $notifiable): array
    {
        // 'database' stores it in your notifications table for the UI
        // 'mail' sends the actual email
        return ['database', 'mail'];
    }

    /**
     * Get the mail representation of the notification.
     */
    public function toMail(object $notifiable): MailMessage
    {
        return (new MailMessage)
            ->subject("Personnel Enlisted: {$this->user->name}")
            ->greeting("Hello, {$notifiable->name}!")
            ->line("Good news! **{$this->user->name}** has accepted your invitation and is now part of the unit: **{$this->team->name}**.")
            ->action('View Unit Dashboard', url(route('teams.show', $this->team->id)))
            ->line('You can now assign tasks and track their progress in the Activity Feed.');
    }

    /**
     * Data stored in the 'data' column of your 'notifications' database table.
     * This is what your frontend 'Notification Bell' or 'Alerts' will read.
     */

    public function toArray(object $notifiable): array
    {
        return [
            'team_id' => $this->team->id,
            'team_name' => $this->team->name,
            'user_name' => $this->user->name,
            'message' => "{$this->user->name} has joined the unit: {$this->team->name}",
            'action_url' => route('teams.show', $this->team->id),
            'type' => 'invitation_accepted'
        ];
    }
}
