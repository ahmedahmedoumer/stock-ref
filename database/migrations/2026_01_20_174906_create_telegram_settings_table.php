<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

class CreateTelegramSettingsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('telegram_settings', function (Blueprint $table) {
            $table->engine = 'InnoDB';
            $table->integer('id', true);
            $table->text('bot_token')->nullable();
            $table->string('chat_id', 191)->nullable();
            $table->boolean('is_enabled')->default(0);
            $table->text('notification_types')->nullable();
            $table->timestamps(6);
            $table->softDeletes();
        });

        // Insert default record
        DB::table('telegram_settings')->insert(
            array(
                'id' => 1,
                'bot_token' => null,
                'chat_id' => null,
                'is_enabled' => 0,
                'notification_types' => json_encode([]),
            )
        );
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('telegram_settings');
    }
}
