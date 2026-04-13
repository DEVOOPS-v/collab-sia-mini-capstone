<?php

namespace App\Policies;

use App\Models\User;
use App\Models\Team;

class TeamPolicy
{
    public function viewAny(User $user): bool
    {
        return true;
    }
    public function view(User $user, Team $team): bool
    {
        return $team->members->contains($user);
    }
    public function create(User $user): bool
    {
        return $user->hasPermissionTo('create teams');
    }
    public function update(User $user, Team $team): bool
    {
        return $team->isManagedBy($user);
    }
    public function delete(User $user, Team $team): bool
    {
        return $team->isManagedBy($user);
    }
}
