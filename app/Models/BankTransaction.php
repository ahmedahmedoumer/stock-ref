<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class BankTransaction extends Model
{
    use SoftDeletes;

    protected $dates = ['deleted_at'];

    protected $fillable = [
        'Ref', 'bank_account_id', 'to_bank_account_id', 'type',
        'amount', 'transaction_date', 'description', 'user_id',
        'created_at', 'updated_at', 'deleted_at',
    ];

    protected $casts = [
        'bank_account_id' => 'integer',
        'to_bank_account_id' => 'integer',
        'user_id' => 'integer',
        'amount' => 'decimal:2',
        'transaction_date' => 'date',
    ];

    public function bankAccount()
    {
        return $this->belongsTo('App\Models\BankAccount', 'bank_account_id');
    }

    public function toBankAccount()
    {
        return $this->belongsTo('App\Models\BankAccount', 'to_bank_account_id');
    }

    public function user()
    {
        return $this->belongsTo('App\Models\User');
    }

    public function payslips()
    {
        return $this->hasMany('App\Models\Payslip', 'bank_transaction_id');
    }
}

