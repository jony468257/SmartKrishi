<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Crop extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'name',
        'sowing_date',
        'fertilizer',
        'water_schedule',
        'harvest_date',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
