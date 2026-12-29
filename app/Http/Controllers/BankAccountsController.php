<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Models\BankAccount;
use App\Models\BankTransaction;
use App\Models\Role;
use App\utils\helpers;
use Carbon\Carbon;
use DB;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class BankAccountsController extends BaseController
{

    //-------------- Get Banking Statistics -----------\\

    public function statistics(Request $request)
    {
        $this->authorizeForUser($request->user('api'), 'view', BankAccount::class);

        $role = Auth::user()->roles()->first();
        $view_records = Role::findOrFail($role->id)->inRole('record_view');
        $user_id = Auth::user()->id;

        // Total Accounts
        $accountsQuery = BankAccount::where('deleted_at', '=', null);
        if (!$view_records) {
            $accountsQuery->where('user_id', '=', $user_id);
        }
        $totalAccounts = $accountsQuery->count();

        // Get user's account IDs for filtering transactions
        $userAccountIds = [];
        if (!$view_records) {
            $userAccountIds = BankAccount::where('deleted_at', '=', null)
                ->where('user_id', '=', $user_id)
                ->pluck('id')
                ->toArray();
        }

        // Base transaction query builder
        $buildTransactionQuery = function($type = null) use ($view_records, $userAccountIds) {
            $query = BankTransaction::where('deleted_at', '=', null);
            if ($type) {
                $query->where('type', $type);
            }
            if (!$view_records && !empty($userAccountIds)) {
                $query->whereIn('bank_account_id', $userAccountIds);
            }
            return $query;
        };

        // Total Transactions
        $totalTransactions = $buildTransactionQuery()->count();

        // Total Transfers
        $totalTransfers = $buildTransactionQuery('transfer')->count();

        // Total Deposits
        $totalDeposits = $buildTransactionQuery('deposit')->count();

        // Total Withdrawals
        $totalWithdrawals = $buildTransactionQuery('withdrawal')->count();

        // Total Deposits Amount
        $totalDepositsAmount = $buildTransactionQuery('deposit')->sum('amount') ?? 0;

        // Total Withdrawals Amount
        $totalWithdrawalsAmount = $buildTransactionQuery('withdrawal')->sum('amount') ?? 0;

        // Total Transfers Amount
        $totalTransfersAmount = $buildTransactionQuery('transfer')->sum('amount') ?? 0;

        return response()->json([
            'total_accounts' => $totalAccounts,
            'total_transactions' => $totalTransactions,
            'total_transfers' => $totalTransfers,
            'total_deposits' => $totalDeposits,
            'total_withdrawals' => $totalWithdrawals,
            'total_deposits_amount' => $totalDepositsAmount,
            'total_withdrawals_amount' => $totalWithdrawalsAmount,
            'total_transfers_amount' => $totalTransfersAmount,
        ]);
    }

    //-------------- Show All Bank Accounts -----------\\

    public function index(request $request)
    {
        $this->authorizeForUser($request->user('api'), 'view', BankAccount::class);

        // How many items do you want to display.
        $perPage = $request->limit;
        $pageStart = \Request::get('page', 1);
        // Start displaying items from this number;
        $offSet = ($pageStart * $perPage) - $perPage;
        $order = $request->SortField ?: 'id';
        $dir = $request->SortType ?: 'desc';
        $helpers = new helpers();
        $role = Auth::user()->roles()->first();
        $view_records = Role::findOrFail($role->id)->inRole('record_view');
        // Filter fields With Params to retrieve
        $columns = array(0 => 'account_number', 1 => 'account_name', 2 => 'user_id', 3 => 'bank_name');
        $param = array(0 => 'like', 1 => 'like', 2 => '=', 3 => 'like');
        $data = array();

        // Check If User Has Permission View  All Records
        $BankAccounts = BankAccount::with('user')
            ->where('deleted_at', '=', null)
            ->where(function ($query) use ($view_records) {
                if (!$view_records) {
                    return $query->where('user_id', '=', Auth::user()->id);
                }
            });

        //Multiple Filter
        $Filtred = $helpers->filter($BankAccounts, $columns, $param, $request)
        //Search With Multiple Param
            ->where(function ($query) use ($request) {
                return $query->when($request->filled('search'), function ($query) use ($request) {
                    return $query->where('account_number', 'LIKE', "%{$request->search}%")
                        ->orWhere('account_name', 'LIKE', "%{$request->search}%")
                        ->orWhere('bank_name', 'LIKE', "%{$request->search}%")
                        ->orWhere('branch_name', 'LIKE', "%{$request->search}%")
                        ->orWhere(function ($query) use ($request) {
                            return $query->whereHas('user', function ($q) use ($request) {
                                $q->where('username', 'LIKE', "%{$request->search}%")
                                  ->orWhere('email', 'LIKE', "%{$request->search}%");
                            });
                        });
                });
            });
        $totalRows = $Filtred->count();
        if($perPage == "-1"){
            $perPage = $totalRows;
        }
        
        // Ensure valid sort direction
        $dir = strtolower($dir);
        if (!in_array($dir, ['asc', 'desc'])) {
            $dir = 'desc';
        }
        
        $BankAccounts = $Filtred->offset($offSet)
            ->limit($perPage)
            ->orderBy($order, $dir)
            ->get();

        foreach ($BankAccounts as $BankAccount) {
            $item['id'] = $BankAccount->id;
            $item['account_number'] = $BankAccount->account_number;
            $item['account_name'] = $BankAccount->account_name;
            $item['bank_name'] = $BankAccount->bank_name;
            $item['branch_name'] = $BankAccount->branch_name;
            $item['balance'] = $BankAccount->balance;
            $item['is_active'] = $BankAccount->is_active;
            $item['user_name'] = $BankAccount->user ? $BankAccount->user->username : '';
            $item['user_email'] = $BankAccount->user ? $BankAccount->user->email : '';
            $data[] = $item;
        }

        $users = User::where('deleted_at', '=', null)->get(['id', 'username', 'email']);

        return response()->json([
            'bank_accounts' => $data,
            'users' => $users,
            'totalRows' => $totalRows,
        ]);

    }

    //-------------- Store New Bank Account -----------\\

    public function store(Request $request)
    {
        $this->authorizeForUser($request->user('api'), 'create', BankAccount::class);

        request()->validate([
            'bank_account.account_number' => 'required|unique:bank_accounts,account_number',
            'bank_account.account_name' => 'required',
            'bank_account.user_id' => 'required|exists:users,id',
        ]);

        $bankAccount = BankAccount::create([
            'account_number' => $request['bank_account']['account_number'],
            'account_name' => $request['bank_account']['account_name'],
            'bank_name' => $request['bank_account']['bank_name'] ?? null,
            'branch_name' => $request['bank_account']['branch_name'] ?? null,
            'user_id' => $request['bank_account']['user_id'],
            'balance' => $request['bank_account']['balance'] ?? 0.00,
            'notes' => $request['bank_account']['notes'] ?? null,
            'is_active' => $request['bank_account']['is_active'] ?? true,
        ]);

        return response()->json(['success' => true]);
    }

    //------------ function show -----------\\

    public function show($id)
    {
        $bankAccount = BankAccount::with(['user', 'transactions', 'incomingTransactions'])
            ->where('deleted_at', '=', null)
            ->findOrFail($id);

        // Get all transactions (both from and to this account)
        $allTransactions = BankTransaction::with(['bankAccount', 'toBankAccount', 'user'])
            ->where('deleted_at', '=', null)
            ->where(function($query) use ($id) {
                $query->where('bank_account_id', $id)
                      ->orWhere('to_bank_account_id', $id);
            })
            ->get();

        // Sort transactions chronologically (oldest first) using both date and time
        $sortedTransactions = $allTransactions->sortBy(function($transaction) {
            return $transaction->transaction_date . ' ' . $transaction->created_at->format('Y-m-d H:i:s');
        })->values();

        // Calculate initial balance by working backwards from current balance
        $currentBalance = $bankAccount->balance;
        $initialBalance = $currentBalance;
        
        // Process transactions in reverse chronological order (newest to oldest) to calculate initial balance
        foreach ($sortedTransactions->reverse() as $transaction) {
            $isFromAccount = $transaction->bank_account_id == $id;
            $isToAccount = $transaction->to_bank_account_id == $id;
            
            // Reverse the transaction effect to get balance before this transaction
            if ($isFromAccount) {
                if ($transaction->type == 'deposit') {
                    $initialBalance -= $transaction->amount; // Remove deposit: balance was lower before
                } elseif ($transaction->type == 'withdrawal') {
                    $initialBalance += $transaction->amount; // Add back withdrawal: balance was higher before
                } elseif ($transaction->type == 'transfer') {
                    $initialBalance += $transaction->amount; // Add back transfer out: balance was higher before
                }
            } elseif ($isToAccount && $transaction->type == 'transfer') {
                $initialBalance -= $transaction->amount; // Remove transfer in: balance was lower before
            }
        }
        
        // Now process transactions forward chronologically to calculate balance after each
        $runningBalance = $initialBalance;
        $transactionsWithBalance = [];
        
        foreach ($sortedTransactions as $transaction) {
            $isFromAccount = $transaction->bank_account_id == $id;
            $isToAccount = $transaction->to_bank_account_id == $id;
            
            // Apply transaction effect to calculate balance after this transaction
            if ($isFromAccount) {
                if ($transaction->type == 'deposit') {
                    $runningBalance += $transaction->amount;
                } elseif ($transaction->type == 'withdrawal') {
                    $runningBalance -= $transaction->amount;
                } elseif ($transaction->type == 'transfer') {
                    $runningBalance -= $transaction->amount; // Money going out
                }
            } elseif ($isToAccount && $transaction->type == 'transfer') {
                $runningBalance += $transaction->amount; // Money coming in
            }
            
            // Check if transaction has a payslip
            $payslip = $transaction->payslips()->where('deleted_at', '=', null)->first();
            
            $item['id'] = $transaction->id;
            $item['Ref'] = $transaction->Ref;
            $item['type'] = $transaction->type;
            $item['amount'] = $transaction->amount;
            $item['transaction_date'] = $transaction->transaction_date;
            $item['created_at'] = $transaction->created_at->toDateTimeString();
            $item['description'] = $transaction->description;
            $item['from_account'] = $transaction->bankAccount ? $transaction->bankAccount->account_number : '';
            $item['to_account'] = $transaction->toBankAccount ? $transaction->toBankAccount->account_number : '';
            $item['user_name'] = $transaction->user ? $transaction->user->username : '';
            $item['balance_after'] = round($runningBalance, 2);
            $item['payslip_id'] = $payslip ? $payslip->id : null;
            $transactionsWithBalance[] = $item;
        }
        
        // Sort by created_at desc (latest first) for display
        usort($transactionsWithBalance, function($a, $b) {
            // Use both transaction_date and created_at for accurate sorting
            $timeA = strtotime($a['transaction_date'] . ' ' . $a['created_at']);
            $timeB = strtotime($b['transaction_date'] . ' ' . $b['created_at']);
            return $timeB - $timeA; // Descending order (newest first)
        });

        // Get payslips with transaction relationship
        $payslips = $bankAccount->payslips()
            ->with(['bankTransaction'])
            ->where('deleted_at', '=', null)
            ->orderBy('payslip_date', 'desc')
            ->get();

        return response()->json([
            'bank_account' => $bankAccount,
            'transactions' => $transactionsWithBalance,
            'payslips' => $payslips,
        ]);
    }

    //-------------- Update Bank Account -----------\\

    public function update(Request $request, $id)
    {

        $this->authorizeForUser($request->user('api'), 'update', BankAccount::class);
        $role = Auth::user()->roles()->first();
        $view_records = Role::findOrFail($role->id)->inRole('record_view');
        $bankAccount = BankAccount::findOrFail($id);

        // Check If User Has Permission view All Records
        if (!$view_records) {
            // Check If User->id === bankAccount->user_id
            $this->authorizeForUser($request->user('api'), 'check_record', $bankAccount);
        }

        request()->validate([
            'bank_account.account_number' => 'required|unique:bank_accounts,account_number,' . $id,
            'bank_account.account_name' => 'required',
            'bank_account.user_id' => 'required|exists:users,id',
        ]);

        $bankAccount->update([
            'account_number' => $request['bank_account']['account_number'],
            'account_name' => $request['bank_account']['account_name'],
            'bank_name' => $request['bank_account']['bank_name'] ?? null,
            'branch_name' => $request['bank_account']['branch_name'] ?? null,
            'user_id' => $request['bank_account']['user_id'],
            'notes' => $request['bank_account']['notes'] ?? null,
            'is_active' => $request['bank_account']['is_active'] ?? true,
        ]);

        return response()->json(['success' => true]);
    }

    //-------------- Delete Bank Account -----------\\

    public function destroy(Request $request, $id)
    {
        $this->authorizeForUser($request->user('api'), 'delete', BankAccount::class);
        $role = Auth::user()->roles()->first();
        $view_records = Role::findOrFail($role->id)->inRole('record_view');
        $bankAccount = BankAccount::findOrFail($id);

        // Check If User Has Permission view All Records
        if (!$view_records) {
            // Check If User->id === bankAccount->user_id
            $this->authorizeForUser($request->user('api'), 'check_record', $bankAccount);
        }

        // Check if account has transactions
        $hasTransactions = BankTransaction::where('deleted_at', '=', null)
            ->where(function($query) use ($id) {
                $query->where('bank_account_id', $id)
                      ->orWhere('to_bank_account_id', $id);
            })
            ->exists();

        if ($hasTransactions) {
            return response()->json(['success' => false, 'message' => 'Cannot delete account with existing transactions'], 400);
        }

        $bankAccount->update([
            'deleted_at' => Carbon::now(),
        ]);

        return response()->json(['success' => true]);
    }

    //-------------- Delete by selection  ---------------\\

    public function delete_by_selection(Request $request)
    {
        $this->authorizeForUser($request->user('api'), 'delete', BankAccount::class);
        $selectedIds = $request->selectedIds;
        $role = Auth::user()->roles()->first();
        $view_records = Role::findOrFail($role->id)->inRole('record_view');

        foreach ($selectedIds as $account_id) {
            $bankAccount = BankAccount::findOrFail($account_id);

            // Check If User Has Permission view All Records
            if (!$view_records) {
                // Check If User->id === bankAccount->user_id
                $this->authorizeForUser($request->user('api'), 'check_record', $bankAccount);
            }

            // Check if account has transactions
            $hasTransactions = BankTransaction::where('deleted_at', '=', null)
                ->where(function($query) use ($account_id) {
                    $query->where('bank_account_id', $account_id)
                          ->orWhere('to_bank_account_id', $account_id);
                })
                ->exists();

            if (!$hasTransactions) {
                $bankAccount->update([
                    'deleted_at' => Carbon::now(),
                ]);
            }
        }
        return response()->json(['success' => true]);
    }

    //---------------- Show Form Create Bank Account ---------------\\

    public function create(Request $request)
    {

        $this->authorizeForUser($request->user('api'), 'create', BankAccount::class);

        $users = User::where('deleted_at', '=', null)->get(['id', 'username', 'email']);

        return response()->json([
            'users' => $users,
        ]);
    }

    //------------- Show Form Edit Bank Account -----------\\

    public function edit(Request $request, $id)
    {

        $this->authorizeForUser($request->user('api'), 'update', BankAccount::class);
        $role = Auth::user()->roles()->first();
        $view_records = Role::findOrFail($role->id)->inRole('record_view');
        $BankAccount = BankAccount::where('deleted_at', '=', null)->findOrFail($id);

        // Check If User Has Permission view All Records
        if (!$view_records) {
            // Check If User->id === BankAccount->user_id
            $this->authorizeForUser($request->user('api'), 'check_record', $BankAccount);
        }

        $data['account_number'] = $BankAccount->account_number;
        $data['account_name'] = $BankAccount->account_name;
        $data['bank_name'] = $BankAccount->bank_name;
        $data['branch_name'] = $BankAccount->branch_name;
        $data['user_id'] = $BankAccount->user_id;
        $data['balance'] = $BankAccount->balance;
        $data['notes'] = $BankAccount->notes;
        $data['is_active'] = $BankAccount->is_active;

        $users = User::where('deleted_at', '=', null)->get(['id', 'username', 'email']);

        return response()->json([
            'bank_account' => $data,
            'users' => $users,
        ]);
    }

}
