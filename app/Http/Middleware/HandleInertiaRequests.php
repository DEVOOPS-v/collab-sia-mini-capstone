<?php

namespace App\Http\Middleware;

use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    protected $rootView = 'app';

    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    public function share(Request $request): array
    {
        return [
            ...parent::share($request),
            'auth' => [
                'user' => $request->user() ? [
                    'id' => $request->user()->id,
                    'name' => $request->user()->name,
                    'email' => $request->user()->email,
                    'roles' => $request->user()->getRoleNames(),
                    'permissions' => $request->user()->getAllPermissions()->pluck('name'),

                    // UPDATE: Only send unread notifications 
                    // This matches the "NEW" count in your React header.
                    'notifications' => $request->user()->unreadNotifications,
                ] : null,
            ],

            // Shared flash messages for your 'Invitation accepted!' alerts
            'flash' => [
                'message' => fn() => $request->session()->get('message'),
                'success' => fn() => $request->session()->get('success'),
                'error' => fn() => $request->session()->get('error'),
                'showWelcomeModal' => fn() => $request->session()->get('showWelcomeModal'),
            ],

            // If you use Ziggy for routing in React, keep this here:
            // 'ziggy' => fn() => [
            //     ...(new \Tightenco\Ziggy\Ziggy)->toArray(),
            //     'location' => $request->url(),
            // ],
        ];
    }
}
