<?php

namespace App\Notifications;

use App\Models\Team;
use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class TeamInvitationNotification extends Notification
{
    use Queueable;

    public function __construct(protected Team $team) {}

    public function via($notifiable): array
    {
        // 'mail' sends the Google email, 'database' creates the in-app notice
        return ['mail', 'database'];
    }

    public function toMail($notifiable): MailMessage
    {
        return (new MailMessage)
            ->subject("You've been invited to join {$this->team->name}")
            ->greeting("Hello, {$notifiable->name}!")
            ->line("You have been added as a collaborator to the project: **{$this->team->name}**.")
            ->action('View Project Hub', url(route('teams.show', $this->team->id)))
            ->line('Start collaborating with your team now!');
    }

    public function toArray($notifiable): array
    {
        // This is what gets saved in the 'data' column of your notifications table
        return [
            'team_id' => $this->team->id,
            'team_name' => $this->team->name,
            'inviter_name' => auth()->user()->name,
            'message' => "invited you to the team: {$this->team->name}",
            'action_url' => route('teams.show', $this->team->id),
        ];
    }

    
}
