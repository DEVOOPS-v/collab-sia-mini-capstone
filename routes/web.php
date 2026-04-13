<?php

use App\Models\Team;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

// Controllers
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\SnippetController;
use App\Http\Controllers\AnalyticsController;
use App\Http\Controllers\TeamController;
use App\Http\Controllers\SettingsController;
use App\Http\Controllers\NotificationController;

// Admin Controllers
use App\Http\Controllers\Admin\AdminDashboardController;
use App\Http\Controllers\Admin\AdminUserController;
use App\Http\Controllers\Admin\AdminAnalyticsController;
use App\Http\Controllers\Admin\AdminTeamController;
use App\Http\Controllers\Admin\AdminReportController;

/*
|--------------------------------------------------------------------------
| Public Routes
|--------------------------------------------------------------------------
*/

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
    ]);
});

/*
|--------------------------------------------------------------------------
| Authenticated Console Routes
|--------------------------------------------------------------------------
*/
Route::middleware(['auth', 'verified'])->group(function () {

    // Main Console & Analytics
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');
    Route::get('/analytics', [AnalyticsController::class, 'index'])->name('analytics');
    Route::get('/analytics/export', [AnalyticsController::class, 'export'])->name('analytics.export');

    // Development Tools (Snippets)
    // Ensure SnippetController has an index() method to satisfy 'snippets.index'
    Route::resource('snippets', SnippetController::class);

    // Team Management Core
    Route::resource('teams', TeamController::class)
        ->middleware('can:viewAny,' . Team::class);

    // Custom Team Operations
    Route::controller(TeamController::class)->group(function () {
        Route::get('/teams/{team}/add-member', 'addMemberForm')->name('teams.add-member-form');
        Route::post('/teams/{team}/add-member', 'addMember')->name('teams.add-member');
        Route::delete('/teams/{team}/members/{member}', 'removeMember')->name('teams.remove-member');
        Route::post('/teams/{team}/switch', 'switchTeam')->name('teams.switch');
        Route::get('/join/{invite_code}', 'join')->name('teams.join');

        // Note: Invitation destruction for recruitment logic
        Route::delete('/invitations/{id}', 'destroyInvitation')->name('teams.invitations.destroy');
    });

    // Notification Handling
    Route::controller(NotificationController::class)->group(function () {
        Route::post('/notifications/{id}/accept', 'accept')->name('notifications.accept');
        Route::post('/notifications/{id}/decline', 'decline')->name('notifications.decline');
    });

    // Settings & Personalization
    Route::get('/settings', [SettingsController::class, 'index'])->name('settings.index');
    Route::put('/settings/profile', [SettingsController::class, 'updateProfile'])->name('settings.profile.update');
    Route::put('/settings/password', [SettingsController::class, 'updatePassword'])->name('settings.password.update');

    // Profile Management
    Route::controller(ProfileController::class)->group(function () {
        Route::get('/profile', 'edit')->name('profile.edit');
        Route::patch('/profile', 'update')->name('profile.update');
        Route::delete('/profile', 'destroy')->name('profile.destroy');
    });
});

/*
|--------------------------------------------------------------------------
| Admin Core System
|--------------------------------------------------------------------------
*/
Route::middleware(['auth', 'role:admin'])->prefix('admin')->name('admin.')->group(function () {
    Route::get('/dashboard', [AdminDashboardController::class, 'index'])->name('dashboard');
    Route::get('/analytics', [AdminAnalyticsController::class, 'index'])->name('analytics');

    Route::resource('users', AdminUserController::class)->except(['show']);
    Route::post('/users/{user}/impersonate', [AdminUserController::class, 'impersonate'])->name('users.impersonate');

    Route::resource('teams', AdminTeamController::class)->except(['show']);
    Route::get('/teams/{team}/members', [AdminTeamController::class, 'members'])->name('teams.members');

    Route::get('/reports', [AdminReportController::class, 'index'])->name('reports');
    Route::post('/reports/generate', [AdminReportController::class, 'generate'])->name('reports.generate');
});

require __DIR__ . '/auth.php';
