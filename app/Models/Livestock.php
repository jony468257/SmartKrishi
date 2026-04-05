<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Livestock extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'name',
        'type',
        'birth_date',
        'health_status',
        'vaccination_due',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
