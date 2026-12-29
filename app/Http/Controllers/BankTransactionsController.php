<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Models\BankAccount;
use App\Models\BankTransaction;
use App\Models\Payslip;
use App\Models\Role;
use App\utils\helpers;
use App\Services\TelegramNotificationService;
use Carbon\Carbon;
use DB;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;

class BankTransactionsController extends BaseController
{

    //-------------- Show All Bank Transactions -----------\\

    public function index(request $request)
    {
        $this->authorizeForUser($request->user('api'), 'view', BankTransaction::class);

        // How many items do you want to display.
        $perPage = $request->limit;
        $pageStart = \Request::get('page', 1);
        // Start displaying items from this number;
        $offSet = ($pageStart * $perPage) - $perPage;
        $order = $request->SortField;
        $dir = $request->SortType;
        $helpers = new helpers();
        $role = Auth::user()->roles()->first();
        $view_records = Role::findOrFail($role->id)->inRole('record_view');
        // Filter fields With Params to retrieve
        $columns = array(0 => 'Ref', 1 => 'type', 2 => 'bank_account_id', 3 => 'transaction_date');
        $param = array(0 => 'like', 1 => '=', 2 => '=', 3 => '=');
        $data = array();

        // Check If User Has Permission View  All Records
        $BankTransactions = BankTransaction::with(['bankAccount', 'toBankAccount', 'user', 'payslips' => function($query) {
            $query->where('deleted_at', '=', null);
        }])
            ->where('deleted_at', '=', null)
            ->where(function ($query) use ($view_records) {
                if (!$view_records) {
                    return $query->where('user_id', '=', Auth::user()->id);
                }
            });

        //Multiple Filter
        $Filtred = $helpers->filter($BankTransactions, $columns, $param, $request)
        //Search With Multiple Param
            ->where(function ($query) use ($request) {
                return $query->when($request->filled('search'), function ($query) use ($request) {
                    return $query->where('Ref', 'LIKE', "%{$request->search}%")
                        ->orWhere('type', 'LIKE', "%{$request->search}%")
                        ->orWhere('description', 'LIKE', "%{$request->search}%")
                        ->orWhere(function ($query) use ($request) {
                            return $query->whereHas('bankAccount', function ($q) use ($request) {
                                $q->where('account_number', 'LIKE', "%{$request->search}%");
                            });
                        })
                        ->orWhere(function ($query) use ($request) {
                            return $query->whereHas('toBankAccount', function ($q) use ($request) {
                                $q->where('account_number', 'LIKE', "%{$request->search}%");
                            });
                        });
                });
            });
        $totalRows = $Filtred->count();
        if($perPage == "-1"){
            $perPage = $totalRows;
        }
        $BankTransactions = $Filtred->offset($offSet)
            ->limit($perPage)
            ->orderBy($order, $dir)
            ->get();

        foreach ($BankTransactions as $Transaction) {
            // Check if transaction has a payslip
            $payslip = $Transaction->payslips()->where('deleted_at', '=', null)->first();
            
            $item['id'] = $Transaction->id;
            $item['Ref'] = $Transaction->Ref;
            $item['type'] = $Transaction->type;
            $item['amount'] = $Transaction->amount;
            $item['transaction_date'] = $Transaction->transaction_date;
            $item['description'] = $Transaction->description;
            $item['account_number'] = $Transaction->bankAccount ? $Transaction->bankAccount->account_number : '';
            $item['to_account_number'] = $Transaction->toBankAccount ? $Transaction->toBankAccount->account_number : '';
            $item['user_name'] = $Transaction->user ? $Transaction->user->username : '';
            $item['payslip_id'] = $payslip ? $payslip->id : null;
            $data[] = $item;
        }

        $bankAccounts = BankAccount::where('deleted_at', '=', null)
            ->where('is_active', true)
            ->get(['id', 'account_number', 'account_name']);

        return response()->json([
            'transactions' => $data,
            'bank_accounts' => $bankAccounts,
            'totalRows' => $totalRows,
        ]);

    }

    //-------------- Store New Bank Transaction -----------\\

    public function store(Request $request)
    {
        $this->authorizeForUser($request->user('api'), 'create', BankTransaction::class);

        request()->validate([
            'transaction.type' => 'required|in:deposit,withdrawal,transfer',
            'transaction.bank_account_id' => 'required|exists:bank_accounts,id',
            'transaction.amount' => 'required|numeric|min:0.01',
            'transaction.transaction_date' => 'required|date',
            'transaction.payslip_file' => 'nullable|image|mimes:jpeg,jpg,png,gif,webp|max:1024', // Max 1MB
        ]);

        $type = $request['transaction']['type'];
        $bankAccountId = $request['transaction']['bank_account_id'];
        $amount = $request['transaction']['amount'];
        $toAccountId = $request['transaction']['to_bank_account_id'] ?? null;

        // Validate transfer requires to_account
        if ($type === 'transfer' && !$toAccountId) {
            return response()->json(['success' => false, 'message' => 'Transfer requires destination account'], 400);
        }

        // Validate transfer doesn't use same account
        if ($type === 'transfer' && $bankAccountId == $toAccountId) {
            return response()->json(['success' => false, 'message' => 'Source and destination accounts cannot be the same'], 400);
        }

        // Get bank account
        $bankAccount = BankAccount::where('deleted_at', '=', null)
            ->where('id', $bankAccountId)
            ->firstOrFail();

        // Validate sufficient funds for withdrawal and transfer
        if (in_array($type, ['withdrawal', 'transfer'])) {
            if ($bankAccount->balance < $amount) {
                return response()->json(['success' => false, 'message' => 'Insufficient funds'], 400);
            }
        }

        // For transfer, validate destination account exists
        if ($type === 'transfer') {
            $toAccount = BankAccount::where('deleted_at', '=', null)
                ->where('id', $toAccountId)
                ->firstOrFail();
        }

        DB::beginTransaction();
        try {
            // Create transaction
            $transaction = BankTransaction::create([
                'Ref' => $this->getNumberOrder($type),
                'bank_account_id' => $bankAccountId,
                'to_bank_account_id' => $toAccountId,
                'type' => $type,
                'amount' => $amount,
                'transaction_date' => $request['transaction']['transaction_date'],
                'description' => $request['transaction']['description'] ?? null,
                'user_id' => Auth::user()->id,
            ]);

            // Handle payslip file upload if provided
            if ($request->hasFile('transaction.payslip_file')) {
                $file = $request->file('transaction.payslip_file');
                
                // Validate file type and size (already validated in request validation, but double-check)
                if ($file->isValid() && $file->getSize() <= 1024 * 1024) { // 1MB
                    $fileName = time() . '_' . uniqid() . '.' . $file->getClientOriginalExtension();
                    $filePath = $file->storeAs('payslips', $fileName, 'public');

                    // Generate payslip number
                    $payslipNumber = $this->getPayslipNumberOrder();

                    // Create payslip record
                    Payslip::create([
                        'payslip_number' => $payslipNumber,
                        'bank_account_id' => $bankAccountId,
                        'bank_transaction_id' => $transaction->id,
                        'user_id' => Auth::user()->id,
                        'payslip_date' => $request['transaction']['transaction_date'],
                        'amount' => $amount,
                        'file_path' => $filePath,
                        'notes' => $request['transaction']['description'] ?? null,
                    ]);
                }
            }

            // Update balances
            if ($type === 'deposit') {
                $bankAccount->balance += $amount;
                $bankAccount->save();
            } elseif ($type === 'withdrawal') {
                $bankAccount->balance -= $amount;
                $bankAccount->save();
            } elseif ($type === 'transfer') {
                $bankAccount->balance -= $amount;
                $bankAccount->save();
                $toAccount->balance += $amount;
                $toAccount->save();
            }

            // Reload transaction with relationships for notification
            $transaction->load(['bankAccount', 'toBankAccount', 'user']);

            // Send Telegram notification
            try {
                $telegramService = new TelegramNotificationService();
                $telegramService->notifyBankTransaction($transaction, Auth::user());
            } catch (\Exception $e) {
                // Log error but don't fail the transaction
                \Log::error('Failed to send Telegram notification for bank transaction: ' . $e->getMessage());
            }

            DB::commit();
            return response()->json(['success' => true]);
        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json(['success' => false, 'message' => $e->getMessage()], 400);
        }
    }

    //------------ function show -----------\\

    public function show($id)
    {
        $transaction = BankTransaction::with(['bankAccount', 'toBankAccount', 'user', 'payslips'])
            ->where('deleted_at', '=', null)
            ->findOrFail($id);

        return response()->json([
            'transaction' => $transaction,
        ]);
    }

    //-------------- Update Bank Transaction -----------\\

    public function update(Request $request, $id)
    {
        $this->authorizeForUser($request->user('api'), 'update', BankTransaction::class);
        $role = Auth::user()->roles()->first();
        $view_records = Role::findOrFail($role->id)->inRole('record_view');
        $transaction = BankTransaction::findOrFail($id);

        // Check If User Has Permission view All Records
        if (!$view_records) {
            // Check If User->id === transaction->user_id
            $this->authorizeForUser($request->user('api'), 'check_record', $transaction);
        }

        request()->validate([
            'transaction.type' => 'required|in:deposit,withdrawal,transfer',
            'transaction.bank_account_id' => 'required|exists:bank_accounts,id',
            'transaction.amount' => 'required|numeric|min:0.01',
            'transaction.transaction_date' => 'required|date',
        ]);

        $type = $request['transaction']['type'];
        $bankAccountId = $request['transaction']['bank_account_id'];
        $amount = $request['transaction']['amount'];
        $toAccountId = $request['transaction']['to_bank_account_id'] ?? null;

        // Validate transfer requires to_account
        if ($type === 'transfer' && !$toAccountId) {
            return response()->json(['success' => false, 'message' => 'Transfer requires destination account'], 400);
        }

        // Validate transfer doesn't use same account
        if ($type === 'transfer' && $bankAccountId == $toAccountId) {
            return response()->json(['success' => false, 'message' => 'Source and destination accounts cannot be the same'], 400);
        }

        // Get bank accounts
        $bankAccount = BankAccount::where('deleted_at', '=', null)
            ->where('id', $bankAccountId)
            ->firstOrFail();

        $oldBankAccount = $transaction->bankAccount;
        $oldToAccount = $transaction->toBankAccount;

        // Validate sufficient funds for withdrawal and transfer
        if (in_array($type, ['withdrawal', 'transfer'])) {
            // Calculate available balance (current balance + old transaction amount if it was a deposit/transfer in)
            $availableBalance = $bankAccount->balance;
            if ($transaction->bank_account_id == $bankAccountId) {
                if ($transaction->type == 'deposit') {
                    $availableBalance -= $transaction->amount; // Remove old deposit
                } elseif ($transaction->type == 'transfer') {
                    $availableBalance += $transaction->amount; // Add back old transfer out
                }
            } elseif ($oldToAccount && $oldToAccount->id == $bankAccountId && $transaction->type == 'transfer') {
                $availableBalance -= $transaction->amount; // Remove old transfer in
            }

            if ($availableBalance < $amount) {
                return response()->json(['success' => false, 'message' => 'Insufficient funds'], 400);
            }
        }

        // For transfer, validate destination account exists
        if ($type === 'transfer') {
            $toAccount = BankAccount::where('deleted_at', '=', null)
                ->where('id', $toAccountId)
                ->firstOrFail();
        }

        DB::beginTransaction();
        try {
            // Reverse old transaction effects
            if ($oldBankAccount) {
                if ($transaction->type === 'deposit') {
                    $oldBankAccount->balance -= $transaction->amount;
                    $oldBankAccount->save();
                } elseif ($transaction->type === 'withdrawal') {
                    $oldBankAccount->balance += $transaction->amount;
                    $oldBankAccount->save();
                } elseif ($transaction->type === 'transfer') {
                    $oldBankAccount->balance += $transaction->amount;
                    $oldBankAccount->save();
                    if ($oldToAccount) {
                        $oldToAccount->balance -= $transaction->amount;
                        $oldToAccount->save();
                    }
                }
            }

            // Update transaction
            $transaction->update([
                'bank_account_id' => $bankAccountId,
                'to_bank_account_id' => $toAccountId,
                'type' => $type,
                'amount' => $amount,
                'transaction_date' => $request['transaction']['transaction_date'],
                'description' => $request['transaction']['description'] ?? null,
            ]);

            // Apply new transaction effects
            if ($type === 'deposit') {
                $bankAccount->balance += $amount;
                $bankAccount->save();
            } elseif ($type === 'withdrawal') {
                $bankAccount->balance -= $amount;
                $bankAccount->save();
            } elseif ($type === 'transfer') {
                $bankAccount->balance -= $amount;
                $bankAccount->save();
                $toAccount->balance += $amount;
                $toAccount->save();
            }

            // Reload transaction with relationships for notification
            $transaction->load(['bankAccount', 'toBankAccount', 'user']);

            // Send Telegram notification
            try {
                $telegramService = new TelegramNotificationService();
                $telegramService->notifyBankTransaction($transaction, Auth::user());
            } catch (\Exception $e) {
                // Log error but don't fail the transaction
                \Log::error('Failed to send Telegram notification for bank transaction: ' . $e->getMessage());
            }

            DB::commit();
            return response()->json(['success' => true]);
        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json(['success' => false, 'message' => $e->getMessage()], 400);
        }
    }

    //-------------- Delete Bank Transaction -----------\\

    public function destroy(Request $request, $id)
    {
        $this->authorizeForUser($request->user('api'), 'delete', BankTransaction::class);
        $role = Auth::user()->roles()->first();
        $view_records = Role::findOrFail($role->id)->inRole('record_view');
        $transaction = BankTransaction::with(['bankAccount', 'toBankAccount'])
            ->where('deleted_at', '=', null)
            ->findOrFail($id);

        // Check If User Has Permission view All Records
        if (!$view_records) {
            // Check If User->id === transaction->user_id
            $this->authorizeForUser($request->user('api'), 'check_record', $transaction);
        }

        DB::beginTransaction();
        try {
            // Reverse the transaction effect on balances
            $bankAccount = $transaction->bankAccount;
            $toAccount = $transaction->toBankAccount;

            if ($bankAccount) {
                if ($transaction->type === 'deposit') {
                    // Reverse deposit: subtract from balance
                    $bankAccount->balance -= $transaction->amount;
                    $bankAccount->save();
                } elseif ($transaction->type === 'withdrawal') {
                    // Reverse withdrawal: add back to balance
                    $bankAccount->balance += $transaction->amount;
                    $bankAccount->save();
                } elseif ($transaction->type === 'transfer') {
                    // Reverse transfer: add back to source account
                    $bankAccount->balance += $transaction->amount;
                    $bankAccount->save();
                    
                    // Subtract from destination account
                    if ($toAccount) {
                        $toAccount->balance -= $transaction->amount;
                        $toAccount->save();
                    }
                }
            }

            // Delete associated payslips
            $transaction->payslips()->update(['deleted_at' => Carbon::now()]);

            // Reload transaction with relationships for notification (before soft delete)
            $transaction->load(['bankAccount', 'toBankAccount', 'user']);

            // Send Telegram notification
            try {
                $telegramService = new TelegramNotificationService();
                $telegramService->notifyBankTransactionDeleted($transaction, Auth::user());
            } catch (\Exception $e) {
                // Log error but don't fail the deletion
                \Log::error('Failed to send Telegram notification for deleted bank transaction: ' . $e->getMessage());
            }

            // Soft delete the transaction
            $transaction->update([
                'deleted_at' => Carbon::now(),
            ]);

            DB::commit();
            return response()->json(['success' => true]);
        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json(['success' => false, 'message' => $e->getMessage()], 400);
        }
    }

    //-------------- Delete by selection  ---------------\\

    public function delete_by_selection(Request $request)
    {
        $this->authorizeForUser($request->user('api'), 'delete', BankTransaction::class);
        $selectedIds = $request->selectedIds;
        $role = Auth::user()->roles()->first();
        $view_records = Role::findOrFail($role->id)->inRole('record_view');

        foreach ($selectedIds as $transaction_id) {
            $transaction = BankTransaction::with(['bankAccount', 'toBankAccount'])
                ->where('deleted_at', '=', null)
                ->findOrFail($transaction_id);

            // Check If User Has Permission view All Records
            if (!$view_records) {
                // Check If User->id === transaction->user_id
                $this->authorizeForUser($request->user('api'), 'check_record', $transaction);
            }

            DB::beginTransaction();
            try {
                // Reverse the transaction effect on balances
                $bankAccount = $transaction->bankAccount;
                $toAccount = $transaction->toBankAccount;

                if ($bankAccount) {
                    if ($transaction->type === 'deposit') {
                        // Reverse deposit: subtract from balance
                        $bankAccount->balance -= $transaction->amount;
                        $bankAccount->save();
                    } elseif ($transaction->type === 'withdrawal') {
                        // Reverse withdrawal: add back to balance
                        $bankAccount->balance += $transaction->amount;
                        $bankAccount->save();
                    } elseif ($transaction->type === 'transfer') {
                        // Reverse transfer: add back to source account
                        $bankAccount->balance += $transaction->amount;
                        $bankAccount->save();
                        
                        // Subtract from destination account
                        if ($toAccount) {
                            $toAccount->balance -= $transaction->amount;
                            $toAccount->save();
                        }
                    }
                }

                $transaction->update([
                    'deleted_at' => Carbon::now(),
                ]);

                DB::commit();
            } catch (\Exception $e) {
                DB::rollBack();
            }
        }
        return response()->json(['success' => true]);
    }

    //--------------- Reference Number of Transaction ----------------\\

    public function getNumberOrder($type)
    {
        $prefix = strtoupper(substr($type, 0, 3)); // DEP, WIT, TRA
        $last = DB::table('bank_transactions')
            ->where('type', $type)
            ->latest('id')
            ->first();

        if ($last) {
            $item = $last->Ref;
            $nwMsg = explode("_", $item);
            if (count($nwMsg) > 1) {
                $inMsg = $nwMsg[1] + 1;
                $code = $nwMsg[0] . '_' . $inMsg;
            } else {
                $code = $prefix . '_1111';
            }
        } else {
            $code = $prefix . '_1111';
        }
        return $code;
    }

    //--------------- Reference Number of Payslip ----------------

    public function getPayslipNumberOrder()
    {
        $last = DB::table('payslips')
            ->latest('id')
            ->first();

        if ($last) {
            $item = $last->payslip_number;
            $nwMsg = explode("_", $item);
            if (count($nwMsg) > 1) {
                $inMsg = $nwMsg[1] + 1;
                $code = $nwMsg[0] . '_' . $inMsg;
            } else {
                $code = 'PSL_1111';
            }
        } else {
            $code = 'PSL_1111';
        }
        return $code;
    }

    //---------------- Show Form Create Transaction ---------------\\

    public function create(Request $request)
    {
        $this->authorizeForUser($request->user('api'), 'create', BankTransaction::class);

        $bankAccounts = BankAccount::where('deleted_at', '=', null)
            ->where('is_active', true)
            ->get(['id', 'account_number', 'account_name', 'balance']);

        return response()->json([
            'bank_accounts' => $bankAccounts,
        ]);
    }

    //------------- Show Form Edit Transaction -----------\\

    public function edit(Request $request, $id)
    {
        $this->authorizeForUser($request->user('api'), 'edit', BankTransaction::class);
        $role = Auth::user()->roles()->first();
        $view_records = Role::findOrFail($role->id)->inRole('record_view');
        $transaction = BankTransaction::with(['bankAccount', 'toBankAccount'])
            ->where('deleted_at', '=', null)
            ->findOrFail($id);

        // Check If User Has Permission view All Records
        if (!$view_records) {
            // Check If User->id === transaction->user_id
            $this->authorizeForUser($request->user('api'), 'check_record', $transaction);
        }

        $bankAccounts = BankAccount::where('deleted_at', '=', null)
            ->where('is_active', true)
            ->get(['id', 'account_number', 'account_name', 'balance']);

        return response()->json([
            'transaction' => $transaction,
            'bank_accounts' => $bankAccounts,
        ]);
    }
}

