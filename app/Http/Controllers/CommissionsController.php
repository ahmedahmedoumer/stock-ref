<?php

namespace App\Http\Controllers;

use App\Models\Commission;
use App\Models\User;
use App\Models\Product;
use App\Models\Role;
use App\Models\Permission;
use App\Models\Expense;
use App\Models\ExpenseCategory;
use App\Models\Warehouse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;

class CommissionsController extends BaseController
{
    /**
     * Get commission summary - list of users with totals
     * Only owner/admin can view all, sales users can only view their own
     */
    public function summary(Request $request)
    {
        $user = Auth::user();
        $isAdmin = $this->isAdminOrOwner($user);

        // Build base query
        $query = Commission::with('user', 'product');

        // Apply filters before grouping
        if ($request->filled('date_from')) {
            $query->whereDate('created_at', '>=', $request->date_from);
        }
        if ($request->filled('date_to')) {
            $query->whereDate('created_at', '<=', $request->date_to);
        }
        if ($request->filled('user_id')) {
            $query->where('user_id', $request->user_id);
        }
        if ($request->filled('product_id')) {
            $query->where('product_id', $request->product_id);
        }
        if ($request->filled('status')) {
            $query->where('status', $request->status);
        }

        // If not admin, only show current user's commissions
        if (!$isAdmin) {
            $query->where('user_id', $user->id);
        }

        // Group by user_id and calculate totals
        $query->select(
            'user_id',
            DB::raw('SUM(commission_amount) as total_earned'),
            DB::raw('SUM(paid_amount) as total_paid'),
            DB::raw('SUM(commission_amount - paid_amount) as total_due')
        )->groupBy('user_id');

        $commissions = $query->get();

        // Calculate commissions from fully paid sales only
        $paidSalesQuery = Commission::with('user', 'product', 'sale')
            ->whereNotNull('sale_id')
            ->whereHas('sale', function($q) {
                $q->where('payment_statut', 'paid');
            });

        // Apply same filters
        if ($request->filled('date_from')) {
            $paidSalesQuery->whereDate('created_at', '>=', $request->date_from);
        }
        if ($request->filled('date_to')) {
            $paidSalesQuery->whereDate('created_at', '<=', $request->date_to);
        }
        if ($request->filled('user_id')) {
            $paidSalesQuery->where('user_id', $request->user_id);
        }
        if ($request->filled('product_id')) {
            $paidSalesQuery->where('product_id', $request->product_id);
        }
        if ($request->filled('status')) {
            $paidSalesQuery->where('status', $request->status);
        }

        // If not admin, only show current user's commissions
        if (!$isAdmin) {
            $paidSalesQuery->where('user_id', $user->id);
        }

        // Group by user_id and sum commission amounts from fully paid sales
        $paidSalesCommissions = $paidSalesQuery
            ->select(
                'user_id',
                DB::raw('SUM(commission_amount) as total_earned_from_paid_sales')
            )
            ->groupBy('user_id')
            ->get()
            ->keyBy('user_id');

        $data = [];
        foreach ($commissions as $commission) {
            $paidSalesTotal = $paidSalesCommissions->get($commission->user_id);
            $totalEarnedFromPaidSales = round($paidSalesTotal ? $paidSalesTotal->total_earned_from_paid_sales : 0, 2);
            $totalPaid = round($commission->total_paid, 2);
            $totalDue = $totalEarnedFromPaidSales - $totalPaid; // Due is based on earned from paid sales only
            
            $data[] = [
                'user_id' => $commission->user_id,
                'user_name' => $commission->user ? $commission->user->firstname . ' ' . $commission->user->lastname : 'N/A',
                'total_earned' => $totalEarnedFromPaidSales, // Only from fully paid sales
                'total_paid' => $totalPaid,
                'total_due' => round($totalDue, 2),
            ];
        }

        return response()->json([
            'commissions' => $data,
            'is_admin' => $isAdmin,
        ]);
    }

    /**
     * Get user commission details
     * Shows summary cards, breakdown by product, and detailed sale-level view
     */
    public function userDetails(Request $request, $userId)
    {
        $user = Auth::user();
        $isAdmin = $this->isAdminOrOwner($user);

        // Check if user can view this user's commissions
        if (!$isAdmin && $user->id != $userId) {
            return response()->json(['error' => 'Unauthorized'], 403);
        }

        $query = Commission::with('user', 'product', 'sale')
            ->where('user_id', $userId);

        // Apply filters
        if ($request->filled('date_from')) {
            $query->whereDate('created_at', '>=', $request->date_from);
        }
        if ($request->filled('date_to')) {
            $query->whereDate('created_at', '<=', $request->date_to);
        }
        if ($request->filled('product_id')) {
            $query->where('product_id', $request->product_id);
        }
        if ($request->filled('status')) {
            $query->where('status', $request->status);
        }

        $commissions = $query->orderBy('created_at', 'desc')->get();

        // Calculate total_earned only from fully paid sales
        $totalEarnedFromPaidSales = $commissions
            ->filter(function($commission) {
                return $commission->sale && $commission->sale->payment_statut === 'paid';
            })
            ->sum('commission_amount');
        
        $totalPaid = round($commissions->sum('paid_amount'), 2);
        $totalDue = $totalEarnedFromPaidSales - $totalPaid; // Due is based on earned from paid sales only

        // Calculate summary
        $summary = [
            'total_earned' => round($totalEarnedFromPaidSales, 2), // Only from fully paid sales
            'total_paid' => $totalPaid,
            'total_due' => round($totalDue, 2),
        ];

        // Breakdown by product
        $productBreakdown = [];
        $productGroups = $commissions->groupBy('product_id');
        foreach ($productGroups as $productId => $productCommissions) {
            $product = Product::find($productId);
            $productBreakdown[] = [
                'product_id' => $productId,
                'product_name' => $product ? $product->name : 'N/A',
                'total_qty_sold' => round($productCommissions->sum('quantity_sold'), 2),
                'total_commission' => round($productCommissions->sum('commission_amount'), 2),
            ];
        }

        // Detailed sale-level view
        $detailedView = [];
        foreach ($commissions as $commission) {
            $product = $commission->product;
            $requiredQty = $product && $product->commission_required_qty ? $product->commission_required_qty : 0;
            $calculation = $requiredQty > 0 
                ? "floor({$commission->quantity_sold} / {$requiredQty}) = {$commission->commission_units}"
                : "N/A";
            
            $detailedView[] = [
                'id' => $commission->id,
                'date' => $commission->created_at->format('Y-m-d'),
                'sale_id' => $commission->sale_id,
                'sale_ref' => $commission->sale ? $commission->sale->Ref : 'N/A',
                'product_id' => $commission->product_id,
                'product_name' => $commission->product ? $commission->product->name : 'N/A',
                'quantity_sold' => round($commission->quantity_sold, 2),
                'commission_units' => $commission->commission_units,
                'commission_calculation' => $calculation,
                'commission_amount' => round($commission->commission_amount, 2),
                'paid_amount' => round($commission->paid_amount, 2),
                'status' => $commission->status,
                'paid_at' => $commission->paid_at ? (is_string($commission->paid_at) ? Carbon::parse($commission->paid_at)->format('Y-m-d H:i:s') : $commission->paid_at->format('Y-m-d H:i:s')) : null,
                'warehouse_id' => $commission->sale && $commission->sale->warehouse ? $commission->sale->warehouse->id : null,
                'warehouse_name' => $commission->sale && $commission->sale->warehouse ? $commission->sale->warehouse->name : null,
            ];
        }

        return response()->json([
            'user' => User::find($userId),
            'summary' => $summary,
            'product_breakdown' => $productBreakdown,
            'detailed_view' => $detailedView,
            'is_admin' => $isAdmin,
        ]);
    }

    /**
     * Update commission payment
     * Only owner/admin can mark commissions as paid
     * Creates expense when payment is made
     */
    public function updatePayment(Request $request)
    {
        $user = Auth::user();
        if (!$this->isAdminOrOwner($user)) {
            return response()->json(['error' => 'Unauthorized'], 403);
        }

        // Normalize create_expense for FormData (converts string "true"/"false" to boolean)
        if ($request->has('create_expense')) {
            $createExpenseValue = $request->input('create_expense');
            if (is_string($createExpenseValue)) {
                $request->merge(['create_expense' => filter_var($createExpenseValue, FILTER_VALIDATE_BOOLEAN)]);
            }
        }

        $request->validate([
            'commission_ids' => 'required|array',
            'commission_ids.*' => 'exists:commissions,id',
            'paid_amounts' => 'required|array',
            'paid_amounts.*' => 'numeric|min:0',
            'create_expense' => 'nullable|boolean',
            'warehouse_id' => 'nullable|exists:warehouses,id',
            'payment_method' => 'required_if:create_expense,true|in:cash,bank transfer',
            'bank_account_id' => 'required_if:payment_method,bank transfer',
            'receipt_file' => 'nullable|file|mimes:jpeg,jpg,png,gif,webp,pdf|max:1024',
        ]);

        $commissionIds = $request->commission_ids;
        $paidAmounts = $request->paid_amounts;
        $createExpense = $request->input('create_expense', false);
        $totalPaymentAmount = 0;

        DB::transaction(function () use ($commissionIds, $paidAmounts, $createExpense, $request, &$totalPaymentAmount) {
            foreach ($commissionIds as $index => $commissionId) {
                $commission = Commission::findOrFail($commissionId);
                $oldPaidAmount = $commission->paid_amount;
                $paidAmount = $paidAmounts[$index] ?? 0;

                // Validate paid_amount doesn't exceed commission_amount
                if ($paidAmount > $commission->commission_amount) {
                    throw new \Exception("Paid amount cannot exceed commission amount for commission ID: {$commissionId}");
                }

                $commission->paid_amount = $paidAmount;
                
                // Update status and paid_at timestamp
                if ($paidAmount >= $commission->commission_amount) {
                    $commission->status = 'paid';
                    if (!$commission->paid_at) {
                        $commission->paid_at = now();
                    }
                } elseif ($paidAmount > 0) {
                    $commission->status = 'partial';
                    // Don't set paid_at for partial payments
                } else {
                    $commission->status = 'unpaid';
                    $commission->paid_at = null;
                }
                
                $commission->save();
                
                // Calculate payment difference for expense
                if ($createExpense && $paidAmount > $oldPaidAmount) {
                    $totalPaymentAmount += ($paidAmount - $oldPaidAmount);
                }
            }

            // Create expense if requested and there's a payment amount
            if ($createExpense && $totalPaymentAmount > 0) {
                $this->createCommissionExpense($totalPaymentAmount, $request, $commissionIds);
            }
        });

        return response()->json(['success' => true, 'message' => 'Payments updated successfully']);
    }

    /**
     * Create or get "User Commission" expense category
     */
    private function getOrCreateCommissionCategory()
    {
        $category = ExpenseCategory::where('name', 'User Commission')
            ->where('deleted_at', null)
            ->first();

        if (!$category) {
            $category = ExpenseCategory::create([
                'name' => 'User Commission',
                'description' => 'Commission payments to users',
                'user_id' => Auth::user()->id,
            ]);
        }

        return $category;
    }

    /**
     * Create expense for commission payment
     */
    private function createCommissionExpense($amount, $request, $commissionIds)
    {
        $category = $this->getOrCreateCommissionCategory();
        
        // Get commissions with sale and user relationships
        $commissions = Commission::with('user', 'sale')->whereIn('id', $commissionIds)->get();
        $userNames = $commissions->map(function($c) {
            return $c->user ? $c->user->firstname . ' ' . $c->user->lastname : 'N/A';
        })->unique()->implode(', ');

        // Get warehouse from sale - use first commission's sale warehouse
        $warehouseId = $request->warehouse_id;
        if (!$warehouseId && $commissions->count() > 0) {
            $firstCommission = $commissions->first();
            if ($firstCommission->sale && $firstCommission->sale->warehouse_id) {
                $warehouseId = $firstCommission->sale->warehouse_id;
            }
        }

        // If still no warehouse, throw error
        if (!$warehouseId) {
            throw new \Exception('Warehouse is required. Please ensure the sale has a warehouse assigned.');
        }

        $saleRefs = $commissions->map(function($c) {
            return $c->sale ? $c->sale->Ref : 'N/A';
        })->unique()->implode(', ');

        $details = "Commission payment for: " . $userNames . " (Sale Refs: " . $saleRefs . ", Commission IDs: " . implode(', ', $commissionIds) . ")";

        $expense = Expense::create([
            'user_id' => Auth::user()->id,
            'date' => now()->format('Y-m-d'),
            'Ref' => $this->getNumberOrder(),
            'warehouse_id' => $warehouseId,
            'expense_category_id' => $category->id,
            'details' => $details,
            'amount' => $amount,
            'payment_method' => $request->payment_method,
            'bank_account_id' => $request->payment_method === 'bank transfer' ? $request->bank_account_id : null,
        ]);

        // Handle bank transfer if needed
        if ($request->payment_method === 'bank transfer' && $request->bank_account_id) {
            $bankAccount = \App\Models\BankAccount::where('deleted_at', '=', null)
                ->where('id', $request->bank_account_id)
                ->firstOrFail();

            if ($bankAccount->balance < $amount) {
                throw new \Exception('Insufficient balance in the selected bank account. Available balance: ' . number_format($bankAccount->balance, 2));
            }

            $ref = app('App\Http\Controllers\BankTransactionsController')->getNumberOrder('withdrawal');
            
            $bankTransaction = \App\Models\BankTransaction::create([
                'bank_account_id' => $bankAccount->id,
                'type' => 'withdrawal',
                'Ref' => $ref,
                'date' => now()->format('Y-m-d'),
                'amount' => $amount,
                'description' => $details,
                'user_id' => Auth::user()->id,
            ]);

            $bankAccount->balance -= $amount;
            $bankAccount->save();

            // Handle payslip file upload if provided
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
                    \App\Models\Payslip::create([
                        'payslip_number' => $payslipNumber,
                        'bank_account_id' => $request->bank_account_id,
                        'bank_transaction_id' => $bankTransaction->id,
                        'user_id' => Auth::user()->id,
                        'payslip_date' => now()->format('Y-m-d'),
                        'amount' => $amount,
                        'file_path' => $filePath,
                        'notes' => 'Commission Payment Receipt - ' . $expense->Ref,
                    ]);
                }
            }
        }

        return $expense;
    }

    /**
     * Get number order for expense reference
     */
    private function getNumberOrder()
    {
        $last = Expense::where('deleted_at', '=', null)->orderBy('id', 'DESC')->first();
        if ($last) {
            $item = $last->Ref;
            $nw = (int)substr($item, -6) + 1;
            $zeros = ['0', '00', '000', '0000', '00000'];
            $number = str_pad($nw, 6, '0', STR_PAD_LEFT);
        } else {
            $number = '000001';
        }
        return 'EXP-' . $number;
    }

    /**
     * Update commission quantity and recalculate
     */
    public function updateQuantity(Request $request, $id)
    {
        $user = Auth::user();
        if (!$this->isAdminOrOwner($user)) {
            return response()->json(['error' => 'Unauthorized'], 403);
        }

        $request->validate([
            'quantity_sold' => 'required|numeric|min:0',
        ]);

        $commission = Commission::with('product', 'sale')->findOrFail($id);
        
        // Get sale price from sale details
        $saleDetail = \App\Models\SaleDetail::where('sale_id', $commission->sale_id)
            ->where('product_id', $commission->product_id)
            ->first();
        
        if (!$saleDetail) {
            return response()->json(['error' => 'Sale detail not found'], 404);
        }

        $salePrice = $saleDetail->price;

        // Recalculate commission
        $commissionData = Commission::calculateCommission(
            $commission->product,
            $request->quantity_sold,
            $salePrice
        );

        if (!$commissionData) {
            return response()->json(['error' => 'Failed to calculate commission'], 400);
        }

        // Update commission
        $commission->quantity_sold = $request->quantity_sold;
        $commission->commission_units = $commissionData['commission_units'];
        $commission->commission_amount = $commissionData['commission_amount'];
        
        // If paid_amount exceeds new commission_amount, adjust it
        if ($commission->paid_amount > $commission->commission_amount) {
            $commission->paid_amount = $commission->commission_amount;
        }
        
        $commission->updateStatus();
        $commission->save();

        return response()->json([
            'success' => true,
            'message' => 'Commission updated successfully',
            'commission' => $commission
        ]);
    }

    /**
     * Delete commission
     */
    public function destroy(Request $request, $id)
    {
        $user = Auth::user();
        if (!$this->isAdminOrOwner($user)) {
            return response()->json(['error' => 'Unauthorized'], 403);
        }

        $commission = Commission::findOrFail($id);
        
        // Only allow deletion if not paid or partially paid
        if ($commission->status === 'paid' && $commission->paid_amount >= $commission->commission_amount) {
            return response()->json([
                'error' => 'Cannot delete fully paid commission'
            ], 400);
        }

        $commission->delete();

        return response()->json([
            'success' => true,
            'message' => 'Commission deleted successfully'
        ]);
    }

    /**
     * Export commissions to CSV
     */
    public function exportCsv(Request $request)
    {
        $user = Auth::user();
        $isAdmin = $this->isAdminOrOwner($user);

        $query = Commission::with('user', 'product', 'sale');

        // Apply filters
        if ($request->filled('date_from')) {
            $query->whereDate('created_at', '>=', $request->date_from);
        }
        if ($request->filled('date_to')) {
            $query->whereDate('created_at', '<=', $request->date_to);
        }
        if ($request->filled('user_id')) {
            $query->where('user_id', $request->user_id);
        }
        if ($request->filled('product_id')) {
            $query->where('product_id', $request->product_id);
        }
        if ($request->filled('status')) {
            $query->where('status', $request->status);
        }

        // If not admin, only show current user's commissions
        if (!$isAdmin) {
            $query->where('user_id', $user->id);
        }

        $commissions = $query->orderBy('created_at', 'desc')->get();

        $filename = 'commissions_' . date('Y-m-d_His') . '.csv';
        $headers = [
            'Content-Type' => 'text/csv',
            'Content-Disposition' => "attachment; filename=\"{$filename}\"",
        ];

        $callback = function () use ($commissions) {
            $file = fopen('php://output', 'w');
            
            // Header row
            fputcsv($file, [
                'Date',
                'User',
                'Sale Ref',
                'Product',
                'Quantity Sold',
                'Commission Units',
                'Commission Amount',
                'Paid Amount',
                'Status',
                'Paid At'
            ]);

            // Data rows
            foreach ($commissions as $commission) {
                fputcsv($file, [
                    $commission->created_at->format('Y-m-d'),
                    $commission->user ? $commission->user->firstname . ' ' . $commission->user->lastname : 'N/A',
                    $commission->sale ? $commission->sale->Ref : 'N/A',
                    $commission->product ? $commission->product->name : 'N/A',
                    $commission->quantity_sold,
                    $commission->commission_units,
                    $commission->commission_amount,
                    $commission->paid_amount,
                    $commission->status,
                    $commission->paid_at ? (is_string($commission->paid_at) ? Carbon::parse($commission->paid_at)->format('Y-m-d H:i:s') : $commission->paid_at->format('Y-m-d H:i:s')) : '',
                ]);
            }

            fclose($file);
        };

        return response()->stream($callback, 200, $headers);
    }

    /**
     * Check if user is admin or owner
     */
    private function isAdminOrOwner($user)
    {
        $role = $user->roles()->first();
        if (!$role) {
            return false;
        }

        // Check for admin or owner permissions
        $permissions = ['products_view', 'products_add', 'products_edit', 'products_delete'];
        foreach ($permissions as $permissionName) {
            $permission = Permission::where('name', $permissionName)->first();
            if ($permission && $user->hasRole($permission->roles)) {
                return true;
            }
        }

        return false;
    }
}
