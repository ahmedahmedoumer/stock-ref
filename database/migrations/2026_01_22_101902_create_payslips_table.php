<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreatePayslipsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('payslips', function (Blueprint $table) {
            $table->engine = 'InnoDB';
            $table->integer('id', true);
            $table->string('payslip_number', 192)->unique();
            $table->integer('bank_account_id')->nullable()->index('payslip_account_id');
            $table->integer('bank_transaction_id')->nullable()->index('payslip_transaction_id');
            $table->integer('user_id')->index('payslip_user_id');
            $table->date('payslip_date');
            $table->decimal('amount', 15, 2);
            $table->string('file_path', 500)->nullable();
            $table->text('notes')->nullable();
            $table->timestamps(6);
            $table->softDeletes();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::drop('payslips');
    }
}

