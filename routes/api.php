<?php

use App\Http\Controllers\WebhookController;
use Illuminate\Support\Facades\Route;

Route::post('/github-webhook', [WebhookController::class, 'handleGitHub'])->name('api.github.webhook');
