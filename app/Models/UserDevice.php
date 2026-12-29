<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class UserDevice extends Model
{
    use SoftDeletes;

    protected $dates = ['deleted_at', 'last_activity'];

    protected $fillable = [
        'user_id',
        'session_id',
        'token_id',
        'browser',
        'browser_version',
        'platform',
        'device_type',
        'ip_address',
        'user_agent',
        'location',
        'last_activity',
        'is_active',
        'first_seen_at',
        'is_trusted',
        'is_blocked',
    ];

    protected $casts = [
        'user_id' => 'integer',
        'is_active' => 'boolean',
        'is_trusted' => 'boolean',
        'is_blocked' => 'boolean',
        'last_activity' => 'datetime',
        'first_seen_at' => 'datetime',
    ];

    /**
     * Get the user that owns the device
     */
    public function user()
    {
        return $this->belongsTo('App\Models\User');
    }
}
