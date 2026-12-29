<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Payslip extends Model
{
    use SoftDeletes;

    protected $dates = ['deleted_at'];

    protected $fillable = [
        'payslip_number', 'bank_account_id', 'bank_transaction_id',
        'user_id', 'payslip_date', 'amount', 'file_path', 'notes',
        'created_at', 'updated_at', 'deleted_at',
    ];

    protected $casts = [
        'bank_account_id' => 'integer',
        'bank_transaction_id' => 'integer',
        'user_id' => 'integer',
        'amount' => 'decimal:2',
        'payslip_date' => 'date',
    ];

    public function bankAccount()
    {
        return $this->belongsTo('App\Models\BankAccount', 'bank_account_id');
    }

    public function bankTransaction()
    {
        return $this->belongsTo('App\Models\BankTransaction', 'bank_transaction_id');
    }

    public function user()
    {
        return $this->belongsTo('App\Models\User');
    }
}

