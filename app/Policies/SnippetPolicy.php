<?php

namespace App\Policies;

use App\Models\User;
use App\Models\Snippet;

class SnippetPolicy
{
    public function update(User $user, Snippet $snippet): bool
    {
        return $user->id === $snippet->user_id || $user->hasRole('admin');
    }

    public function delete(User $user, Snippet $snippet): bool
    {
        return $user->id === $snippet->user_id || $user->hasRole('admin');
    }
}
