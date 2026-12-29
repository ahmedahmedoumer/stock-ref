<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class AddDeviceTrustFieldsToUserDevicesTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('user_devices', function (Blueprint $table) {
            $table->timestamp('first_seen_at')->nullable()->after('created_at');
            $table->boolean('is_trusted')->default(0)->after('is_active');
            $table->boolean('is_blocked')->default(0)->after('is_trusted');
            $table->index('is_trusted');
            $table->index('is_blocked');
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('user_devices', function (Blueprint $table) {
            $table->dropIndex(['is_trusted']);
            $table->dropIndex(['is_blocked']);
            $table->dropColumn(['first_seen_at', 'is_trusted', 'is_blocked']);
        });
    }
}
