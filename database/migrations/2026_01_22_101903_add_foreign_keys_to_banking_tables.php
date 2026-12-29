<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class AddForeignKeysToBankingTables extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::table('bank_accounts', function (Blueprint $table) {
            $table->foreign('user_id', 'bank_account_user_id')
                ->references('id')
                ->on('users')
                ->onUpdate('cascade')
                ->onDelete('cascade');
        });

        Schema::table('bank_transactions', function (Blueprint $table) {
            $table->foreign('bank_account_id', 'bank_transaction_account_id')
                ->references('id')
                ->on('bank_accounts')
                ->onUpdate('cascade')
                ->onDelete('cascade');
            
            $table->foreign('to_bank_account_id', 'bank_transaction_to_account_id')
                ->references('id')
                ->on('bank_accounts')
                ->onUpdate('cascade')
                ->onDelete('set null');
            
            $table->foreign('user_id', 'bank_transaction_user_id')
                ->references('id')
                ->on('users')
                ->onUpdate('cascade')
                ->onDelete('cascade');
        });

        Schema::table('payslips', function (Blueprint $table) {
            $table->foreign('bank_account_id', 'payslip_account_id')
                ->references('id')
                ->on('bank_accounts')
                ->onUpdate('cascade')
                ->onDelete('set null');
            
            $table->foreign('bank_transaction_id', 'payslip_transaction_id')
                ->references('id')
                ->on('bank_transactions')
                ->onUpdate('cascade')
                ->onDelete('set null');
            
            $table->foreign('user_id', 'payslip_user_id')
                ->references('id')
                ->on('users')
                ->onUpdate('cascade')
                ->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('bank_accounts', function (Blueprint $table) {
            $table->dropForeign('bank_account_user_id');
        });

        Schema::table('bank_transactions', function (Blueprint $table) {
            $table->dropForeign('bank_transaction_account_id');
            $table->dropForeign('bank_transaction_to_account_id');
            $table->dropForeign('bank_transaction_user_id');
        });

        Schema::table('payslips', function (Blueprint $table) {
            $table->dropForeign('payslip_account_id');
            $table->dropForeign('payslip_transaction_id');
            $table->dropForeign('payslip_user_id');
        });
    }
}

