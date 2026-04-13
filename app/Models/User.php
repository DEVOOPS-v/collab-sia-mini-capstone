<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Spatie\Permission\Traits\HasRoles;

class User extends Authenticatable
{
    use HasFactory, Notifiable, HasRoles;

    protected $fillable = ['name', 'email', 'password'];

    protected $hidden = ['password', 'remember_token'];

    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
        ];
    }

    public function ownedTeams()
    {
        return $this->hasMany(Team::class, 'owner_id');
    }
    public function teams()
    {
        // Adding withPivot('status') is the key to making updateExistingPivot work
        return $this->belongsToMany(Team::class)
            ->withPivot('status')
            ->withTimestamps();
    }

    public function snippets()
    {
        return $this->hasMany(Snippet::class);
    }

    public function activities()
    {
        return $this->hasMany(Activity::class);
    }
}
