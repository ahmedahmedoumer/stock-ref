<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class PackageRecipe extends Model
{
    use SoftDeletes;

    protected $dates = ['deleted_at'];

    protected $fillable = [
        'package_id', 'product_id', 'quantity',
    ];

    protected $casts = [
        'package_id' => 'integer',
        'product_id' => 'integer',
        'quantity' => 'double',
    ];

    public function package()
    {
        return $this->belongsTo('App\Models\Product', 'package_id');
    }

    public function product()
    {
        return $this->belongsTo('App\Models\Product', 'product_id');
    }
}
