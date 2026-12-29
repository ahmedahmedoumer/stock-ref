<?php

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;

class TelegramSettingSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        $now = Carbon::now();

        $payload = [
            'id' => 1,
            'bot_token' => '8405929655:AAHDPyuwmusPMN6-9iI5mf6ub-hKq6Zm0fY',
            'chat_id' => null,
            'is_enabled' => 1,
            'notification_types' => json_encode([]),
            'created_at' => $now,
            'updated_at' => $now,
            'deleted_at' => null,
        ];

        $exists = DB::table('telegram_settings')->where('id', 1)->first();
        if ($exists) {
            DB::table('telegram_settings')->where('id', 1)->update($payload);
        } else {
            DB::table('telegram_settings')->insert($payload);
        }
    }
}

