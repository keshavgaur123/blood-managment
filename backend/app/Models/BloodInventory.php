<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

#[Fillable(['blood_group', 'units_available'])]
class BloodInventory extends Model
{
    use HasFactory;

    public $timestamps = true;
}
