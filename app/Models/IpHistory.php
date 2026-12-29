<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class IpHistory extends Model
{
    use SoftDeletes;

    protected $table = 'ip_history';

    protected $fillable = [
        'user_id',
        'ip_address',
        'country',
        'region',
        'city',
        'isp',
        'is_trusted',
        'is_blocked',
        'first_seen_at',
        'last_seen_at',
        'login_count',
        'failed_login_count',
    ];

    protected $casts = [
        'user_id' => 'integer',
        'is_trusted' => 'boolean',
        'is_blocked' => 'boolean',
        'login_count' => 'integer',
        'failed_login_count' => 'integer',
        'first_seen_at' => 'datetime',
        'last_seen_at' => 'datetime',
    ];

    /**
     * Get the user that owns the IP history
     */
    public function user()
    {
        return $this->belongsTo('App\Models\User');
    }
}
