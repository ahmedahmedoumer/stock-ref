<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class TelegramSetting extends Model
{
    protected $table = 'telegram_settings';

    protected $fillable = [
        'bot_token', 'chat_id', 'is_enabled', 'notification_types'
    ];

    protected $casts = [
        'is_enabled' => 'integer',
        'notification_types' => 'array',
    ];


}

