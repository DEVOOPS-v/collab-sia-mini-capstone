<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Snippet extends Model
{
    protected $fillable = ['user_id', 'title', 'code', 'language'];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
