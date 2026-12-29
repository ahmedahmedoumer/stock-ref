<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class AddExpensePeriodToExpensesTable extends Migration
{
    public function up()
    {
        Schema::table('expenses', function (Blueprint $table) {
            if (!Schema::hasColumn('expenses', 'expense_type')) {
                $table->string('expense_type', 20)->default('fixed')->after('amount');
            }
            if (!Schema::hasColumn('expenses', 'end_date')) {
                $table->date('end_date')->nullable()->after('date');
            }
        });
    }

    public function down()
    {
        Schema::table('expenses', function (Blueprint $table) {
            if (Schema::hasColumn('expenses', 'expense_type')) {
                $table->dropColumn('expense_type');
            }
            if (Schema::hasColumn('expenses', 'end_date')) {
                $table->dropColumn('end_date');
            }
        });
    }
}
