<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class AddCommissionFieldsToProductsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('products', function (Blueprint $table) {
            $table->boolean('commission_enabled')->default(false)->after('product_type');
            // commission_type column removed - will be dropped in separate migration
            $table->decimal('commission_value', 10, 2)->nullable()->after('commission_enabled');
            $table->integer('commission_required_qty')->nullable()->after('commission_value');
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('products', function (Blueprint $table) {
            $table->dropColumn(['commission_enabled', 'commission_value', 'commission_required_qty']);
        });
    }
}
