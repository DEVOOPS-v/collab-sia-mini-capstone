<?php

namespace App\Providers;

use App\Models\Snippet;
use App\Models\Team;
use App\Policies\SnippetPolicy;
use App\Policies\TeamPolicy;
use App\Events\ActivityCreated;
use App\Listeners\SendDiscordNotification;
use App\Listeners\AppendToGoogleSheet;
use Illuminate\Support\Facades\Event;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\Vite;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        // 1. Vite Asset Prefetching (Performance)
        Vite::prefetch(concurrency: 3);

        // 2. Register Policies
        // Snippets are user-owned; Teams are owner-managed
        Gate::policy(Snippet::class, SnippetPolicy::class);

        Gate::policy(Team::class, TeamPolicy::class);

        // 3. Register Event Listeners
        // This is the "brain" of your collaborative integrations
        Event::listen(
            ActivityCreated::class,
            SendDiscordNotification::class
        );

        Event::listen(
            ActivityCreated::class,
            AppendToGoogleSheet::class
        );
    }
}
