<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class UserActivity extends Model
{
    use SoftDeletes;

    protected $dates = ['deleted_at', 'last_activity'];

    protected $fillable = [
        'user_id', 'token_id', 'ip_address', 'user_agent', 'device_type',
        'browser', 'browser_version', 'platform', 'location', 'action',
        'route', 'description', 'last_activity', 'is_active',
        'country', 'region', 'city', 'isp', 'is_suspicious_location'
    ];

    protected $casts = [
        'user_id' => 'integer',
        'is_active' => 'integer',
        'is_suspicious_location' => 'boolean',
        'last_activity' => 'datetime',
    ];

    public function user()
    {
        return $this->belongsTo('App\Models\User');
    }
}
