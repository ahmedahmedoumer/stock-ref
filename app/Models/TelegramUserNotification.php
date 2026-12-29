<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class TelegramUserNotification extends Model
{
    use SoftDeletes;

    protected $table = 'telegram_user_notifications';

    protected $fillable = [
        'user_id', 'name', 'chat_id', 'notification_types', 'is_enabled'
    ];

    protected $casts = [
        'user_id' => 'integer',
        'is_enabled' => 'integer',
        'notification_types' => 'array',
    ];

    public function user()
    {
        return $this->belongsTo('App\Models\User');
    }
}

