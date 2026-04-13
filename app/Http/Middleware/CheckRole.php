<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Symfony\Component\HttpFoundation\Response;

class CheckRole
{
    public function handle(Request $request, Closure $next, string $role): Response
    {
        // 1. Check if logged in
        if (!Auth::check()) {
            return redirect()->route('login');
        }

        // 2. Check if user has the required role
        // (Assuming you have a 'role' column in your users table)
        if (Auth::user()->role !== $role) {
            return redirect()->route('dashboard')->with('error', 'Unauthorized.');
        }

        return $next($request);
    }
}
