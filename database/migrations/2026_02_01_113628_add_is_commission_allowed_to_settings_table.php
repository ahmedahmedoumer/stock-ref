<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

class AddIsCommissionAllowedToSettingsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        if (! Schema::hasColumn('settings', 'is_commission_allowed')) {
            Schema::table('settings', function (Blueprint $table) {
                $table->engine = 'InnoDB';
                // Add after is_session_allowed if it exists, then is_package_allowed, then is_bank_allowed, otherwise after invoice_footer
                if (Schema::hasColumn('settings', 'is_session_allowed')) {
                    $table->boolean('is_commission_allowed')->after('is_session_allowed')->default(0);
                } elseif (Schema::hasColumn('settings', 'is_package_allowed')) {
                    $table->boolean('is_commission_allowed')->after('is_package_allowed')->default(0);
                } elseif (Schema::hasColumn('settings', 'is_bank_allowed')) {
                    $table->boolean('is_commission_allowed')->after('is_bank_allowed')->default(0);
                } else {
                    $table->boolean('is_commission_allowed')->after('invoice_footer')->default(0);
                }
            });
            
            // Update existing records to set default value to 0 (false)
            DB::table('settings')->whereNull('is_commission_allowed')->update(['is_commission_allowed' => 0]);
        }
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('settings', function (Blueprint $table) {
            if (Schema::hasColumn('settings', 'is_commission_allowed')) {
                $table->dropColumn('is_commission_allowed');
            }
        });
    }
}
