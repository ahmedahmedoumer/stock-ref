<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class RemoveCommissionTypeFromProductsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        // Check if column exists before dropping
        if (Schema::hasColumn('products', 'commission_type')) {
            Schema::table('products', function (Blueprint $table) {
                $table->dropColumn('commission_type');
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
        Schema::table('products', function (Blueprint $table) {
            $table->enum('commission_type', ['fixed', 'percentage'])->nullable()->after('commission_enabled');
        });
    }
}
