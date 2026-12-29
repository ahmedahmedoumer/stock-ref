<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use App\Services\TelegramNotificationService;
use App\Models\TelegramUserNotification;
use App\Models\Sale;
use App\Models\Purchase;
use App\Models\Expense;
use App\Models\PaymentSale;
use App\Models\PaymentPurchase;
use App\Models\Client;
use App\Models\Provider;
use App\Models\Product;
use App\Models\product_warehouse;
use Carbon\Carbon;
use DB;

class SendWeeklyTelegramReport extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'telegram:weekly-report';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Send weekly business report via Telegram every Saturday at 7:00 PM EAT';

    /**
     * Create a new command instance.
     *
     * @return void
     */
    public function __construct()
    {
        parent::__construct();
    }

    /**
     * Execute the console command.
     *
     * @return int
     */
    public function handle()
    {
        $telegramService = new TelegramNotificationService();
        
        // Check if weekly report is enabled globally or for any user
        $hasGlobalEnabled = $telegramService->isNotificationEnabled('weekly_report');
        $hasUserEnabled = $this->hasUserWeeklyReportEnabled();
        
        if (!$hasGlobalEnabled && !$hasUserEnabled) {
            $this->info('Weekly report notifications are disabled or not configured.');
            return 0;
        }

        // Get start and end of current week (Monday to Sunday)
        $now = Carbon::now('Africa/Addis_Ababa');
        $startOfWeek = $now->copy()->startOfWeek(Carbon::MONDAY);
        $endOfWeek = $now->copy()->endOfWeek(Carbon::SUNDAY);

        // SALES
        $sales = Sale::where('deleted_at', null)
            ->whereBetween('date', [$startOfWeek->format('Y-m-d'), $endOfWeek->format('Y-m-d')])
            ->get();
        
        $totalSales = $sales->sum('GrandTotal');
        $salesCount = $sales->count();
        $salesPaid = $sales->sum('paid_amount');
        $salesDue = $totalSales - $salesPaid;

        // PURCHASES
        $purchases = Purchase::where('deleted_at', null)
            ->whereBetween('date', [$startOfWeek->format('Y-m-d'), $endOfWeek->format('Y-m-d')])
            ->get();
        
        $totalPurchases = $purchases->sum('GrandTotal');
        $purchasesCount = $purchases->count();
        $purchasesPaid = $purchases->sum('paid_amount');
        $purchasesDue = $totalPurchases - $purchasesPaid;

        // EXPENSES
        $expenses = Expense::where('deleted_at', null)
            ->whereBetween('date', [$startOfWeek->format('Y-m-d'), $endOfWeek->format('Y-m-d')])
            ->get();
        
        $totalExpenses = $expenses->sum('amount');
        $expensesCount = $expenses->count();

        // PAYMENTS
        $paymentsReceived = PaymentSale::where('deleted_at', null)
            ->whereBetween('date', [$startOfWeek->format('Y-m-d'), $endOfWeek->format('Y-m-d')])
            ->sum('montant');
        
        $paymentsSent = PaymentPurchase::where('deleted_at', null)
            ->whereBetween('date', [$startOfWeek->format('Y-m-d'), $endOfWeek->format('Y-m-d')])
            ->sum('montant');
        
        $netPayments = $paymentsReceived - $paymentsSent;

        // PROFIT (Simple calculation: Sales - Purchases - Expenses)
        $profit = $totalSales - $totalPurchases - $totalExpenses;

        // NEW CUSTOMERS & SUPPLIERS
        $newCustomers = Client::where('deleted_at', null)
            ->whereBetween('created_at', [$startOfWeek, $endOfWeek])
            ->count();
        
        $newSuppliers = Provider::where('deleted_at', null)
            ->whereBetween('created_at', [$startOfWeek, $endOfWeek])
            ->count();

        // CUSTOMER & SUPPLIER TOTALS (for the week)
        $customerPaid = $salesPaid;
        $customerDue = $salesDue;
        $supplierPaid = $purchasesPaid;
        $supplierDue = $purchasesDue;

        // TOP CUSTOMERS
        $topCustomers = DB::table('sales')
            ->join('clients', 'sales.client_id', '=', 'clients.id')
            ->where('sales.deleted_at', null)
            ->whereBetween('sales.date', [$startOfWeek->format('Y-m-d'), $endOfWeek->format('Y-m-d')])
            ->select('clients.name', DB::raw('SUM(sales.GrandTotal) as total'))
            ->groupBy('clients.id', 'clients.name')
            ->orderBy('total', 'desc')
            ->limit(5)
            ->get();

        // TOP SUPPLIERS
        $topSuppliers = DB::table('purchases')
            ->join('providers', 'purchases.provider_id', '=', 'providers.id')
            ->where('purchases.deleted_at', null)
            ->whereBetween('purchases.date', [$startOfWeek->format('Y-m-d'), $endOfWeek->format('Y-m-d')])
            ->select('providers.name', DB::raw('SUM(purchases.GrandTotal) as total'))
            ->groupBy('providers.id', 'providers.name')
            ->orderBy('total', 'desc')
            ->limit(5)
            ->get();

        // TOP PURCHASES BY USER
        $topPurchasesByUser = DB::table('purchases')
            ->join('users', 'purchases.user_id', '=', 'users.id')
            ->where('purchases.deleted_at', null)
            ->whereBetween('purchases.date', [$startOfWeek->format('Y-m-d'), $endOfWeek->format('Y-m-d')])
            ->select('users.username', DB::raw('COUNT(purchases.id) as count'))
            ->groupBy('users.id', 'users.username')
            ->orderBy('count', 'desc')
            ->limit(5)
            ->get();

        // STOCK ALERTS
        $lowStockItems = product_warehouse::join('products', 'product_warehouse.product_id', '=', 'products.id')
            ->where('product_warehouse.deleted_at', null)
            ->where('products.deleted_at', null)
            ->whereRaw('product_warehouse.qte <= products.stock_alert')
            ->whereNotNull('products.stock_alert')
            ->count();

        // Build the report message
        $message = "📊 <b>Weekly Business Report</b>\n";
        $message .= "━━━━━━━━━━━━━━━━━━━━\n";
        $message .= "📅 Period: " . $startOfWeek->format('M d') . " - " . $endOfWeek->format('M d, Y') . "\n\n";
        
        // SALES
        $message .= "💰 <b>SALES</b>\n";
        $message .= "├ Total Sales: " . number_format($totalSales, 2) . " ETB\n";
        $message .= "├ Transactions: {$salesCount}\n";
        $message .= "├ Paid: " . number_format($salesPaid, 2) . " ETB\n";
        $message .= "└ Due: " . number_format($salesDue, 2) . " ETB\n\n";
        
        // PURCHASES
        $message .= "🛒 <b>PURCHASES</b>\n";
        $message .= "├ Total Purchases: " . number_format($totalPurchases, 2) . " ETB\n";
        $message .= "├ Transactions: {$purchasesCount}\n";
        $message .= "├ Paid: " . number_format($purchasesPaid, 2) . " ETB\n";
        $message .= "└ Due: " . number_format($purchasesDue, 2) . " ETB\n\n";
        
        // EXPENSES
        $message .= "💸 <b>EXPENSES</b>\n";
        $message .= "├ Total Expenses: " . number_format($totalExpenses, 2) . " ETB\n";
        $message .= "└ Transactions: {$expensesCount}\n\n";
        
        // PROFIT & CASHFLOW
        $message .= "📈 <b>PROFIT & CASHFLOW</b>\n";
        $message .= "├ Profit: " . number_format($profit, 2) . " ETB\n";
        $message .= "├ Payment Received: " . number_format($paymentsReceived, 2) . " ETB\n";
        $message .= "├ Payment Sent: " . number_format($paymentsSent, 2) . " ETB\n";
        $message .= "├ Net Payments: " . number_format($netPayments, 2) . " ETB\n";
        $message .= "└ Total Revenue: " . number_format($totalSales, 2) . " ETB\n\n";
        
        // CUSTOMERS & SUPPLIERS
        $message .= "🤝 <b>CUSTOMERS & SUPPLIERS</b>\n";
        $message .= "├ Customer Paid: " . number_format($customerPaid, 2) . " ETB\n";
        $message .= "├ Customer Due: " . number_format($customerDue, 2) . " ETB\n";
        $message .= "├ Supplier Paid: " . number_format($supplierPaid, 2) . " ETB\n";
        $message .= "└ Supplier Due: " . number_format($supplierDue, 2) . " ETB\n\n";
        
        // BUSINESS GROWTH
        $message .= "📊 <b>BUSINESS GROWTH</b>\n";
        $message .= "├ New Customers: {$newCustomers}\n";
        $message .= "└ New Suppliers: {$newSuppliers}\n\n";
        
        // TOP CUSTOMERS
        if ($topCustomers->count() > 0) {
            $message .= "👥 <b>Top Customers:</b>\n";
            $rank = 1;
            foreach ($topCustomers as $customer) {
                $message .= "   {$rank}. {$customer->name}: " . number_format($customer->total, 2) . " ETB\n";
                $rank++;
            }
            $message .= "\n";
        }
        
        // TOP SUPPLIERS
        if ($topSuppliers->count() > 0) {
            $message .= "🏢 <b>Top Suppliers:</b>\n";
            $rank = 1;
            foreach ($topSuppliers as $supplier) {
                $message .= "   {$rank}. {$supplier->name}: " . number_format($supplier->total, 2) . " ETB\n";
                $rank++;
            }
            $message .= "\n";
        }
        
        // USER ACTIVITY
        if ($topPurchasesByUser->count() > 0) {
            $message .= "👥 <b>USER ACTIVITY</b>\n";
            $message .= "📦 Top Purchases:\n";
            foreach ($topPurchasesByUser as $user) {
                $message .= "   {$user->username}: {$user->count} purchases\n";
            }
            $message .= "\n";
        }
        
        // ALERTS
        if ($lowStockItems > 0) {
            $message .= "⚠️ <b>ALERTS</b>\n";
            $message .= "└ Low Stock Items: {$lowStockItems}\n\n";
        }
        
        $message .= "━━━━━━━━━━━━━━━━━━━━\n";
        $message .= "🤖 Generated: " . $now->format('M d, Y H:i') . " EAT\n";
        $message .= "📱 " . config('app.name', 'Stock Management System');

        // Send the report to global chat (if enabled) and all users with weekly_report enabled
        $sent = $telegramService->sendNotification($message, 'HTML', 'weekly_report');
        
        if ($sent) {
            $this->info('Weekly report sent successfully to enabled recipients!');
        return 0;
        } else {
            $this->error('Failed to send weekly report. No recipients found or all sends failed.');
            return 1;
        }
    }

    /**
     * Check if any user has weekly report enabled
     */
    private function hasUserWeeklyReportEnabled()
    {
        $userNotifications = TelegramUserNotification::where('deleted_at', null)
            ->where('is_enabled', 1)
            ->get();

        foreach ($userNotifications as $userNotif) {
            $types = json_decode($userNotif->notification_types, true);
            if (is_array($types) && in_array('weekly_report', $types)) {
                return true;
            }
        }
        return false;
    }
}
