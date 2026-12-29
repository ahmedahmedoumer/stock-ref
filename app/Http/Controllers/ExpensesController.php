<?php

namespace App\Http\Controllers;
use App\Models\User;
use App\Models\UserWarehouse;
use App\Models\Expense;
use App\Models\ExpenseCategory;
use App\Models\Role;
use App\Models\Warehouse;
use App\Models\BankAccount;
use App\Models\BankTransaction;
use App\Models\Payslip;
use App\Services\TelegramNotificationService;
use App\utils\helpers;
use Carbon\Carbon;
use DB;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;

class ExpensesController extends BaseController
{

    //-------------- Show All  Expenses -----------\\

    public function index(request $request)
    {
        $this->authorizeForUser($request->user('api'), 'view', Expense::class);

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
        $columns = array(0 => 'Ref', 1 => 'warehouse_id', 2 => 'date', 3 => 'expense_category_id');
        $param = array(0 => 'like', 1 => '=', 2 => '=', 3 => '=');
        $data = array();

        // Check If User Has Permission View  All Records
        $Expenses = Expense::with('expense_category', 'warehouse')
            ->where('deleted_at', '=', null)
            ->where(function ($query) use ($view_records) {
                if (!$view_records) {
                    return $query->where('user_id', '=', Auth::user()->id);
                }
            });

        //Multiple Filter
        $Filtred = $helpers->filter($Expenses, $columns, $param, $request)
        //Search With Multiple Param
            ->where(function ($query) use ($request) {
                return $query->when($request->filled('search'), function ($query) use ($request) {
                    return $query->where('Ref', 'LIKE', "%{$request->search}%")
                        ->orWhere('date', 'LIKE', "%{$request->search}%")
                        ->orWhere('details', 'LIKE', "%{$request->search}%")
                        ->orWhere(function ($query) use ($request) {
                            return $query->whereHas('expense_category', function ($q) use ($request) {
                                $q->where('name', 'LIKE', "%{$request->search}%");
                            });
                        })
                        ->orWhere(function ($query) use ($request) {
                            return $query->whereHas('warehouse', function ($q) use ($request) {
                                $q->where('name', 'LIKE', "%{$request->search}%");
                            });
                        });
                });
            });
        $totalRows = $Filtred->count();
        if($perPage == "-1"){
            $perPage = $totalRows;
        }
        $Expenses = $Filtred->offset($offSet)
            ->limit($perPage)
            ->orderBy($order, $dir)
            ->get();

        foreach ($Expenses as $Expense) {

            $item['id'] = $Expense->id;
            $item['date'] = $Expense->date;
            $item['end_date'] = $Expense->end_date;
            $item['expense_type'] = $Expense->expense_type ?: 'fixed';
            $item['Ref'] = $Expense->Ref;
            $item['details'] = $Expense->details;
            $item['amount'] = $Expense->amount;
            $item['warehouse_name'] = $Expense['warehouse']->name;
            $item['category_name'] = $Expense['expense_category']->name;
            $data[] = $item;
        }

        $Expenses_category = ExpenseCategory::where('deleted_at', '=', null)->get(['id', 'name']);

          //get warehouses assigned to user
          $user_auth = auth()->user();
          if($user_auth->is_all_warehouses){
             $warehouses = Warehouse::where('deleted_at', '=', null)->get(['id', 'name']);
          }else{
             $warehouses_id = UserWarehouse::where('user_id', $user_auth->id)->pluck('warehouse_id')->toArray();
             $warehouses = Warehouse::where('deleted_at', '=', null)->whereIn('id', $warehouses_id)->get(['id', 'name']);
          }

        return response()->json([
            'expenses' => $data,
            'Expenses_category' => $Expenses_category,
            'warehouses' => $warehouses,
            'totalRows' => $totalRows,
        ]);

    }

    //-------------- Store New Expense -----------\\

    public function store(Request $request)
    {
        $this->authorizeForUser($request->user('api'), 'create', Expense::class);

        request()->validate([
            'expense.date' => 'required|date',
            'expense.end_date' => 'required_if:expense.expense_type,range|nullable|date|after_or_equal:expense.date',
            'expense.expense_type' => 'nullable|in:fixed,range',
            'expense.warehouse_id' => 'required',
            'expense.category_id' => 'required',
            'expense.details' => 'required',
            'expense.amount' => 'required',
            'expense.payment_method' => 'required|in:cash,bank transfer',
            'expense.bank_account_id' => 'required_if:expense.payment_method,bank transfer',
            'receipt_file' => 'nullable|file|mimes:jpeg,jpg,png,gif,webp,pdf|max:1024',
        ]);

        try {
            \DB::transaction(function () use ($request) {
                $paymentMethod = $request['expense']['payment_method'];
                $amount = $request['expense']['amount'];
                $bankAccountId = $request['expense']['bank_account_id'] ?? null;
                $expenseType = ($request['expense']['expense_type'] ?? 'fixed') === 'range' ? 'range' : 'fixed';
                $endDate = $expenseType === 'range' ? ($request['expense']['end_date'] ?? null) : null;

                // If bank transfer, check balance sufficiency
                if ($paymentMethod == 'bank transfer' && $bankAccountId) {
                    $bankAccount = BankAccount::where('deleted_at', '=', null)
                        ->where('id', $bankAccountId)
                        ->firstOrFail();

                    // Check if balance is sufficient
                    if ($bankAccount->balance < $amount) {
                        throw new \Exception('Insufficient balance in the selected bank account. Available balance: ' . number_format($bankAccount->balance, 2));
                    }
                }

                // Create expense
                $expense = Expense::create([
                    'user_id' => Auth::user()->id,
                    'date' => $request['expense']['date'],
                    'end_date' => $endDate,
                    'expense_type' => $expenseType,
                    'Ref' => $this->getNumberOrder(),
                    'warehouse_id' => $request['expense']['warehouse_id'],
                    'expense_category_id' => $request['expense']['category_id'],
                    'details' => $request['expense']['details'],
                    'amount' => $amount,
                    'payment_method' => $paymentMethod,
                    'bank_account_id' => $bankAccountId,
                ]);

                // If payment method is bank transfer, create bank transaction
                if ($paymentMethod == 'bank transfer' && $bankAccountId) {
                    $bankAccount = BankAccount::where('deleted_at', '=', null)
                        ->where('id', $bankAccountId)
                        ->firstOrFail();

                    // Generate reference number for withdrawal
                    $ref = app('App\Http\Controllers\BankTransactionsController')->getNumberOrder('withdrawal');

                    // Create bank transaction (withdrawal) - if this fails, exception will rollback transaction
                    $bankTransaction = BankTransaction::create([
                        'Ref' => $ref,
                        'bank_account_id' => $bankAccountId,
                        'to_bank_account_id' => null,
                        'type' => 'withdrawal',
                        'amount' => $amount,
                        'transaction_date' => $request['expense']['date'],
                        'description' => 'Expense - ' . $expense->Ref . ' (' . $expense->details . ')',
                        'user_id' => Auth::user()->id,
                    ]);

                    // Verify transaction was created successfully
                    if (!$bankTransaction || !$bankTransaction->id) {
                        throw new \Exception('Failed to create bank transaction');
                    }

                    // Update bank account balance
                    $bankAccount->balance -= $amount;
                    $bankAccount->save();

                    // Reload transaction with relationships for notification
                    $bankTransaction->load(['bankAccount', 'toBankAccount', 'user']);

                    // Send Telegram notification
                    try {
                        $telegramService = new TelegramNotificationService();
                        $telegramService->notifyBankTransaction($bankTransaction, Auth::user());
                    } catch (\Exception $e) {
                        // Log error but don't fail the transaction
                        \Log::error('Failed to send Telegram notification for bank transaction: ' . $e->getMessage());
                    }

                    // Handle receipt file upload if provided
                    if ($request->hasFile('receipt_file')) {
                        $file = $request->file('receipt_file');
                        
                        // Validate file type and size
                        $validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp', 'application/pdf'];
                        if ($file->isValid() && in_array($file->getMimeType(), $validTypes) && $file->getSize() <= 1024 * 1024) { // 1MB
                            $fileName = time() . '_' . uniqid() . '.' . $file->getClientOriginalExtension();
                            $filePath = $file->storeAs('payslips', $fileName, 'public');

                            // Generate payslip number
                            $payslipNumber = app('App\Http\Controllers\BankTransactionsController')->getPayslipNumberOrder();

                            // Create payslip record for the transaction
                            Payslip::create([
                                'payslip_number' => $payslipNumber,
                                'bank_account_id' => $bankAccountId,
                                'bank_transaction_id' => $bankTransaction->id,
                                'user_id' => Auth::user()->id,
                                'payslip_date' => $request['expense']['date'],
                                'amount' => $amount,
                                'file_path' => $filePath,
                                'notes' => 'Expense Receipt - ' . $expense->Ref,
                            ]);
                        }
                    }
                }

                // Send Telegram notification
                try {
                    $telegramService = new \App\Services\TelegramNotificationService();
                    $expense = Expense::with('expense_category', 'warehouse')->findOrFail($expense->id);
                    $telegramService->notifyExpenseCreated($expense, Auth::user());
                } catch (\Exception $e) {
                    \Log::error('Telegram notification error: ' . $e->getMessage());
                }
            }, 10);
        } catch (\Exception $e) {
            // If exception is thrown (e.g., insufficient balance or transaction creation failed), return error response
            return response()->json([
                'success' => false,
                'message' => $e->getMessage()
            ], 400);
        }

        return response()->json(['success' => true, 'message' => 'Expense created successfully'], 200);
    }

    //------------ function show -----------\\

    public function show($id){
        //
        
        }

    //-------------- Update  Expense -----------\\

    public function update(Request $request, $id)
    {

        $this->authorizeForUser($request->user('api'), 'update', Expense::class);
        $role = Auth::user()->roles()->first();
        $view_records = Role::findOrFail($role->id)->inRole('record_view');
        $expense = Expense::findOrFail($id);

        // Check If User Has Permission view All Records
        if (!$view_records) {
            // Check If User->id === expense->id
            $this->authorizeForUser($request->user('api'), 'check_record', $expense);
        }

        request()->validate([
            'expense.date' => 'required|date',
            'expense.end_date' => 'required_if:expense.expense_type,range|nullable|date|after_or_equal:expense.date',
            'expense.expense_type' => 'nullable|in:fixed,range',
            'expense.warehouse_id' => 'required',
            'expense.category_id' => 'required',
            'expense.details' => 'required',
            'expense.amount' => 'required',
        ]);

        $expenseType = ($request['expense']['expense_type'] ?? 'fixed') === 'range' ? 'range' : 'fixed';
        $endDate = $expenseType === 'range' ? ($request['expense']['end_date'] ?? null) : null;

        $expense->update([
            'date' => $request['expense']['date'],
            'end_date' => $endDate,
            'expense_type' => $expenseType,
            'warehouse_id' => $request['expense']['warehouse_id'],
            'expense_category_id' => $request['expense']['category_id'],
            'details' => $request['expense']['details'],
            'amount' => $request['expense']['amount'],
        ]);

        return response()->json(['success' => true]);
    }

    //-------------- Delete Expense -----------\\

    public function destroy(Request $request, $id)
    {
        $this->authorizeForUser($request->user('api'), 'delete', Expense::class);
        $role = Auth::user()->roles()->first();
        $view_records = Role::findOrFail($role->id)->inRole('record_view');
        $expense = Expense::findOrFail($id);

        // Check If User Has Permission view All Records
        if (!$view_records) {
            // Check If User->id === expense->id
            $this->authorizeForUser($request->user('api'), 'check_record', $expense);
        }

        $expense->update([
            'deleted_at' => Carbon::now(),
        ]);

        // Load relationships for notification
        $expense->load(['expense_category', 'warehouse']);

        // Send Telegram notification
        try {
            $telegramService = new TelegramNotificationService();
            $telegramService->notifyExpenseDeleted($expense, Auth::user());
        } catch (\Exception $e) {
            // Log error but don't fail the deletion
            \Log::error('Failed to send Telegram notification for deleted expense: ' . $e->getMessage());
        }

        return response()->json(['success' => true]);
    }

    //-------------- Delete by selection  ---------------\\

    public function delete_by_selection(Request $request)
    {
        $this->authorizeForUser($request->user('api'), 'delete', Expense::class);
        $selectedIds = $request->selectedIds;
        $role = Auth::user()->roles()->first();
        $view_records = Role::findOrFail($role->id)->inRole('record_view');

        foreach ($selectedIds as $expense_id) {
            $expense = Expense::findOrFail($expense_id);

            // Check If User Has Permission view All Records
            if (!$view_records) {
                // Check If User->id === expense->id
                $this->authorizeForUser($request->user('api'), 'check_record', $expense);
            }
            $expense->update([
                'deleted_at' => Carbon::now(),
            ]);

            // Load relationships for notification
            $expense->load(['expense_category', 'warehouse']);

            // Send Telegram notification
            try {
                $telegramService = new TelegramNotificationService();
                $telegramService->notifyExpenseDeleted($expense, Auth::user());
            } catch (\Exception $e) {
                // Log error but don't fail the deletion
                \Log::error('Failed to send Telegram notification for deleted expense: ' . $e->getMessage());
            }
        }
        return response()->json(['success' => true]);
    }

    //--------------- Reference Number of Expense ----------------\\

    public function getNumberOrder()
    {

        $last = DB::table('expenses')->latest('id')->first();

        if ($last) {
            $item = $last->Ref;
            $nwMsg = explode("_", $item);
            $inMsg = $nwMsg[1] + 1;
            $code = $nwMsg[0] . '_' . $inMsg;
        } else {
            $code = 'EXP_1111';
        }
        return $code;

    }


    //---------------- Show Form Create Expense ---------------\\

    public function create(Request $request)
    {

        $this->authorizeForUser($request->user('api'), 'create', Expense::class);

        //get warehouses assigned to user
        $user_auth = auth()->user();
        if($user_auth->is_all_warehouses){
            $warehouses = Warehouse::where('deleted_at', '=', null)->get(['id', 'name']);
        }else{
            $warehouses_id = UserWarehouse::where('user_id', $user_auth->id)->pluck('warehouse_id')->toArray();
            $warehouses = Warehouse::where('deleted_at', '=', null)->whereIn('id', $warehouses_id)->get(['id', 'name']);
        }

        $Expenses_category = ExpenseCategory::where('deleted_at', '=', null)->get(['id', 'name']);

        // Get bank accounts
        $bankAccounts = BankAccount::where('deleted_at', '=', null)
            ->where('is_active', true)
            ->get(['id', 'account_number', 'account_name', 'balance']);

        return response()->json([
            'Expenses_category' => $Expenses_category,
            'warehouses' => $warehouses,
            'bank_accounts' => $bankAccounts,
        ]);
    }

    //------------- Show Form Edit Expense -----------\\

    public function edit(Request $request, $id)
    {

        $this->authorizeForUser($request->user('api'), 'update', Expense::class);
        $role = Auth::user()->roles()->first();
        $view_records = Role::findOrFail($role->id)->inRole('record_view');
        $Expense = Expense::where('deleted_at', '=', null)->findOrFail($id);

        // Check If User Has Permission view All Records
        if (!$view_records) {
            // Check If User->id === Expense->id
            $this->authorizeForUser($request->user('api'), 'check_record', $Expense);
        }

        if ($Expense->warehouse_id) {
            if (Warehouse::where('id', $Expense->warehouse_id)
                ->where('deleted_at', '=', null)
                ->first()) {
                $data['warehouse_id'] = $Expense->warehouse_id;
            } else {
                $data['warehouse_id'] = '';
            }
        } else {
            $data['warehouse_id'] = '';
        }

        if ($Expense->expense_category_id) {
            if (ExpenseCategory::where('id', $Expense->expense_category_id)
                ->where('deleted_at', '=', null)
                ->first()) {
                $data['category_id'] = $Expense->expense_category_id;
            } else {
                $data['category_id'] = '';
            }
        } else {
            $data['category_id'] = '';
        }

        $data['date'] = $Expense->date;
        $data['end_date'] = $Expense->end_date;
        $data['expense_type'] = $Expense->expense_type ?: 'fixed';
        $data['amount'] = $Expense->amount;
        $data['details'] = $Expense->details;

        //get warehouses assigned to user
        $user_auth = auth()->user();
        if($user_auth->is_all_warehouses){
            $warehouses = Warehouse::where('deleted_at', '=', null)->get(['id', 'name']);
        }else{
            $warehouses_id = UserWarehouse::where('user_id', $user_auth->id)->pluck('warehouse_id')->toArray();
            $warehouses = Warehouse::where('deleted_at', '=', null)->whereIn('id', $warehouses_id)->get(['id', 'name']);
        }

        $Expenses_category = ExpenseCategory::where('deleted_at', '=', null)->get(['id', 'name']);

        return response()->json([
            'expense' => $data,
            'expense_Category' => $Expenses_category,
            'warehouses' => $warehouses,
        ]);
    }

}
