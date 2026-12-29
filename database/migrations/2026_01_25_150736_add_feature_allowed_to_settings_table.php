<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class AddFeatureAllowedToSettingsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        if (! Schema::hasColumn('settings', 'is_bank_allowed')) {
            Schema::table('settings', function (Blueprint $table) {
                $table->engine = 'InnoDB';
                $table->boolean('is_bank_allowed')->after('invoice_footer')->default(0);
            });
        }
        
        if (! Schema::hasColumn('settings', 'is_package_allowed')) {
            Schema::table('settings', function (Blueprint $table) {
                $table->engine = 'InnoDB';
                // Add after is_bank_allowed if it exists, otherwise after invoice_footer
                if (Schema::hasColumn('settings', 'is_bank_allowed')) {
                    $table->boolean('is_package_allowed')->after('is_bank_allowed')->default(0);
                } else {
                    $table->boolean('is_package_allowed')->after('invoice_footer')->default(0);
                }
            });
        }
        
        if (! Schema::hasColumn('settings', 'is_session_allowed')) {
            Schema::table('settings', function (Blueprint $table) {
                $table->engine = 'InnoDB';
                // Add after is_package_allowed if it exists, then is_bank_allowed, otherwise after invoice_footer
                if (Schema::hasColumn('settings', 'is_package_allowed')) {
                    $table->boolean('is_session_allowed')->after('is_package_allowed')->default(0);
                } elseif (Schema::hasColumn('settings', 'is_bank_allowed')) {
                    $table->boolean('is_session_allowed')->after('is_bank_allowed')->default(0);
                } else {
                    $table->boolean('is_session_allowed')->after('invoice_footer')->default(0);
                }
            });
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
            if (Schema::hasColumn('settings', 'is_bank_allowed')) {
                $table->dropColumn('is_bank_allowed');
            }
            
            if (Schema::hasColumn('settings', 'is_package_allowed')) {
                $table->dropColumn('is_package_allowed');
            }
            
            if (Schema::hasColumn('settings', 'is_session_allowed')) {
                $table->dropColumn('is_session_allowed');
            }
        });
    }
}
