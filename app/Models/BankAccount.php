<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class BankAccount extends Model
{
    use SoftDeletes;

    protected $dates = ['deleted_at'];

    protected $fillable = [
        'account_number', 'account_name', 'bank_name', 'branch_name',
        'user_id', 'balance', 'notes', 'is_active',
        'created_at', 'updated_at', 'deleted_at',
    ];

    protected $casts = [
        'user_id' => 'integer',
        'balance' => 'decimal:2',
        'is_active' => 'boolean',
    ];

    public function user()
    {
        return $this->belongsTo('App\Models\User');
    }

    public function transactions()
    {
        return $this->hasMany('App\Models\BankTransaction', 'bank_account_id');
    }

    public function incomingTransactions()
    {
        return $this->hasMany('App\Models\BankTransaction', 'to_bank_account_id');
    }

    public function payslips()
    {
        return $this->hasMany('App\Models\Payslip', 'bank_account_id');
    }
}

