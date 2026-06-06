<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

#[Fillable(['donor_id', 'blood_group', 'units', 'donated_at'])]
class Donation extends Model
{
    use HasFactory;

    protected $casts = [
        'donated_at' => 'datetime',
    ];

    public function donor()
    {
        return $this->belongsTo(Donor::class);
    }
}
