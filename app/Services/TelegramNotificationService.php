<?php

namespace App\Services;

use App\Models\TelegramSetting;
use App\Models\TelegramUserNotification;
use Illuminate\Support\Facades\Log;

class TelegramNotificationService
{
    protected $botToken;
    protected $chatId;
    protected $isEnabled;

    public function __construct()
    {
        $settings = TelegramSetting::where('deleted_at', null)->first();
        if ($settings && $settings->is_enabled) {
            $this->botToken = $settings->bot_token;
            $this->chatId = $settings->chat_id;
            $this->isEnabled = true;
        } else {
            $this->isEnabled = false;
        }
    }

    /**
     * Check if notifications are enabled for a specific type (global setting)
     */
    public function isNotificationEnabled($type)
    {
        if (!$this->isEnabled || !$this->botToken || !$this->chatId) {
            return false;
        }

        $settings = TelegramSetting::where('deleted_at', null)->first();
        if (!$settings || !$settings->notification_types) {
            return false;
        }

        $types = json_decode($settings->notification_types, true);
        return in_array($type, $types);
    }

    /**
     * Send a telegram notification to a specific chat ID
     */
    public function sendNotificationToChat($chatId, $message, $parseMode = 'HTML')
    {
        if (!$this->botToken || !$chatId) {
            return false;
        }

        try {
            $url = "https://api.telegram.org/bot{$this->botToken}/sendMessage";
            $data = [
                'chat_id' => $chatId,
                'text' => $message,
                'parse_mode' => $parseMode
            ];

            $ch = curl_init();
            curl_setopt($ch, CURLOPT_URL, $url);
            curl_setopt($ch, CURLOPT_POST, 1);
            curl_setopt($ch, CURLOPT_POSTFIELDS, http_build_query($data));
            curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
            $response = curl_exec($ch);
            $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
            curl_close($ch);

            if ($httpCode == 200) {
                $result = json_decode($response, true);
                return $result && $result['ok'];
            }

            return false;
        } catch (\Exception $e) {
            Log::error('Telegram notification error: ' . $e->getMessage());
            return false;
        }
    }

    /**
     * Send a telegram notification (to global chat or all enabled users)
     */
    public function sendNotification($message, $parseMode = 'HTML', $notificationType = null)
    {
        $sent = false;
        $usersSent = 0;

        // Send to global chat if enabled and this notification type is enabled globally
        if ($this->isEnabled && $this->chatId && $notificationType) {
            if ($this->isNotificationEnabled($notificationType)) {
                $sent = $this->sendNotificationToChat($this->chatId, $message, $parseMode);
            }
        }

        // Send to each user who has this notification type enabled
        if ($notificationType) {
            $userNotifications = TelegramUserNotification::where('deleted_at', null)
                ->where('is_enabled', 1)
                ->get();

            foreach ($userNotifications as $userNotif) {
                // Because of the Eloquent cast, notification_types is already an array
                $types = is_array($userNotif->notification_types)
                    ? $userNotif->notification_types
                    : json_decode($userNotif->notification_types, true);

                // Check if this user has this specific notification type enabled
                if (is_array($types) && in_array($notificationType, $types) && $userNotif->chat_id) {
                    $result = $this->sendNotificationToChat($userNotif->chat_id, $message, $parseMode);
                    if ($result) {
                        $usersSent++;
                    }
                }
            }
        }

        // Return true if sent to global chat or at least one user
        return $sent || $usersSent > 0;
    }

    /**
     * Format date and time in EAT timezone
     */
    protected function formatDateTime($date = null)
    {
        if (!$date) {
            $date = now();
        }
        
        try {
            $dateTime = \Carbon\Carbon::parse($date)->setTimezone('Africa/Addis_Ababa');
            return $dateTime->format('M d, Y H:i');
        } catch (\Exception $e) {
            return now()->format('M d, Y H:i');
        }
    }

    /**
     * Check if any user has this notification type enabled
     */
    protected function hasUserNotificationEnabled($type)
    {
        $userNotifications = TelegramUserNotification::where('deleted_at', null)
            ->where('is_enabled', 1)
            ->whereNotNull('chat_id')
            ->get();

        foreach ($userNotifications as $userNotif) {
            // notification_types is already cast to array on the model
            $types = is_array($userNotif->notification_types)
                ? $userNotif->notification_types
                : json_decode($userNotif->notification_types, true);

            if (is_array($types) && in_array($type, $types)) {
                return true;
            }
        }
        return false;
    }

    /**
     * Notify about new sale
     */
    public function notifySaleCreated($sale, $user)
    {
        // Check global settings or user-specific settings
        $hasGlobalEnabled = $this->isNotificationEnabled('sales');
        $hasUserEnabled = $this->hasUserNotificationEnabled('sales');

        if (!$hasGlobalEnabled && !$hasUserEnabled) {
            return false;
        }

        $message = "🛒 <b>New Sale Created</b>\n";
        $message .= "━━━━━━━━━━━━━━━━━━━━\n";
        $message .= "📋 Reference: {$sale->Ref}\n";
        $message .= "👤 Customer: " . ($sale->client ? $sale->client->name : 'N/A') . "\n";
        $message .= "💰 Grand Total: " . number_format($sale->GrandTotal, 2) . " ETB\n";
        $message .= "💵 Paid: " . number_format($sale->paid_amount ?? 0, 2) . " ETB\n";
        $message .= "📊 Due: " . number_format($sale->GrandTotal - ($sale->paid_amount ?? 0), 2) . " ETB\n";
        $message .= "👷 Created by: {$user->username}\n";
        $message .= "📅 Date: " . $this->formatDateTime($sale->date) . " EAT\n";
        $message .= "━━━━━━━━━━━━━━━━━━━━";

        return $this->sendNotification($message, 'HTML', 'sales');
    }

    /**
     * Notify about new purchase
     */
    public function notifyPurchaseCreated($purchase, $user)
    {
        $hasGlobalEnabled = $this->isNotificationEnabled('purchases');
        $hasUserEnabled = $this->hasUserNotificationEnabled('purchases');

        if (!$hasGlobalEnabled && !$hasUserEnabled) {
            return false;
        }

        $message = "📦 <b>New Purchase Created</b>\n";
        $message .= "━━━━━━━━━━━━━━━━━━━━\n";
        $message .= "📋 Reference: {$purchase->Ref}\n";
        $message .= "🏢 Supplier: " . ($purchase->provider ? $purchase->provider->name : 'N/A') . "\n";
        $message .= "💰 Grand Total: " . number_format($purchase->GrandTotal, 2) . " ETB\n";
        $message .= "💵 Paid: " . number_format($purchase->paid_amount ?? 0, 2) . " ETB\n";
        $message .= "📊 Due: " . number_format($purchase->GrandTotal - ($purchase->paid_amount ?? 0), 2) . " ETB\n";
        $message .= "👷 Created by: {$user->username}\n";
        $message .= "📅 Date: " . $this->formatDateTime($purchase->date) . " EAT\n";
        $message .= "━━━━━━━━━━━━━━━━━━━━";

        return $this->sendNotification($message, 'HTML', 'purchases');
    }

    /**
     * Notify about payment created
     */
    public function notifyPaymentCreated($payment, $user, $type = 'sale')
    {
        $notificationType = $type === 'sale' ? 'sales' : 'purchases';
        $hasGlobalEnabled = $this->isNotificationEnabled('sales') || $this->isNotificationEnabled('purchases');
        $hasUserEnabled = $this->hasUserNotificationEnabled($notificationType);

        if (!$hasGlobalEnabled && !$hasUserEnabled) {
            return false;
        }

        $typeLabel = $type === 'sale' ? 'Sale Payment' : 'Purchase Payment';
        $emoji = $type === 'sale' ? '💵' : '💸';
        $party = $type === 'sale' 
            ? ($payment->sale && $payment->sale->client ? $payment->sale->client->name : 'N/A')
            : ($payment->purchase && $payment->purchase->provider ? $payment->purchase->provider->name : 'N/A');

        $message = "{$emoji} <b>New Payment Created</b>\n";
        $message .= "━━━━━━━━━━━━━━━━━━━━\n";
        $message .= "📋 Type: {$typeLabel}\n";
        $message .= "💰 Amount: " . number_format($payment->montant, 2) . " ETB\n";
        $message .= "👤 " . ($type === 'sale' ? 'Customer' : 'Supplier') . ": {$party}\n";
        $message .= "📋 Reference: " . ($type === 'sale' ? ($payment->sale ? $payment->sale->Ref : 'N/A') : ($payment->purchase ? $payment->purchase->Ref : 'N/A')) . "\n";
        $message .= "💳 Payment Method: " . ($payment->Reglement ?? 'N/A') . "\n";
        $message .= "📊 Status: " . ($payment->montant > 0 ? 'Paid' : 'Unpaid') . "\n";
        $message .= "👷 Created by: {$user->username}\n";
        $message .= "📅 Date: " . $this->formatDateTime($payment->date) . " EAT\n";
        $message .= "━━━━━━━━━━━━━━━━━━━━";

        return $this->sendNotification($message, 'HTML', $notificationType);
    }

    /**
     * Notify about new customer
     */
    public function notifyNewCustomer($customer, $user)
    {
        $hasGlobalEnabled = $this->isNotificationEnabled('system');
        $hasUserEnabled = $this->hasUserNotificationEnabled('system');

        if (!$hasGlobalEnabled && !$hasUserEnabled) {
            return false;
        }

        $message = "👤 <b>New Customer Created</b>\n";
        $message .= "━━━━━━━━━━━━━━━━━━━━\n";
        $message .= "📛 Name: {$customer->name}\n";
        $message .= "📧 Email: " . ($customer->email ?? 'N/A') . "\n";
        $message .= "📞 Phone: " . ($customer->phone ?? 'N/A') . "\n";
        $message .= "👷 Created by: {$user->username}\n";
        $message .= "📅 Date: " . $this->formatDateTime() . " EAT\n";
        $message .= "━━━━━━━━━━━━━━━━━━━━";

        return $this->sendNotification($message, 'HTML', 'system');
    }

    /**
     * Notify about new supplier
     */
    public function notifyNewSupplier($supplier, $user)
    {
        $hasGlobalEnabled = $this->isNotificationEnabled('system');
        $hasUserEnabled = $this->hasUserNotificationEnabled('system');

        if (!$hasGlobalEnabled && !$hasUserEnabled) {
            return false;
        }

        $message = "🏢 <b>New Supplier Created</b>\n";
        $message .= "━━━━━━━━━━━━━━━━━━━━\n";
        $message .= "📛 Name: {$supplier->name}\n";
        $message .= "📧 Email: " . ($supplier->email ?? 'N/A') . "\n";
        $message .= "📞 Phone: " . ($supplier->phone ?? 'N/A') . "\n";
        $message .= "👷 Created by: {$user->username}\n";
        $message .= "📅 Date: " . $this->formatDateTime() . " EAT\n";
        $message .= "━━━━━━━━━━━━━━━━━━━━";

        return $this->sendNotification($message, 'HTML', 'system');
    }

    /**
     * Notify about new user
     */
    public function notifyNewUser($newUser, $user)
    {
        $hasGlobalEnabled = $this->isNotificationEnabled('system');
        $hasUserEnabled = $this->hasUserNotificationEnabled('system');

        if (!$hasGlobalEnabled && !$hasUserEnabled) {
            return false;
        }

        $message = "👥 <b>New User Created</b>\n";
        $message .= "━━━━━━━━━━━━━━━━━━━━\n";
        $message .= "📛 Username: {$newUser->username}\n";
        $message .= "📧 Email: " . ($newUser->email ?? 'N/A') . "\n";
        $message .= "👷 Created by: {$user->username}\n";
        $message .= "📅 Date: " . $this->formatDateTime() . " EAT\n";
        $message .= "━━━━━━━━━━━━━━━━━━━━";

        return $this->sendNotification($message, 'HTML', 'system');
    }

    /**
     * Notify about stock alert
     */
    public function notifyStockAlert($product, $warehouse, $currentQty, $alertQty)
    {
        $hasGlobalEnabled = $this->isNotificationEnabled('stock_alerts');
        $hasUserEnabled = $this->hasUserNotificationEnabled('stock_alerts');

        if (!$hasGlobalEnabled && !$hasUserEnabled) {
            return false;
        }

        $message = "⚠️ <b>Stock Alert</b>\n";
        $message .= "━━━━━━━━━━━━━━━━━━━━\n";
        $message .= "📦 Product: {$product->name}\n";
        $message .= "🏪 Warehouse: {$warehouse->name}\n";
        $message .= "📊 Current Quantity: {$currentQty}\n";
        $message .= "⚠️ Alert Limit: {$alertQty}\n";
        $message .= "📅 Date: " . $this->formatDateTime() . " EAT\n";
        $message .= "━━━━━━━━━━━━━━━━━━━━";

        return $this->sendNotification($message, 'HTML', 'stock_alerts');
    }

    /**
     * Notify about new expense
     */
    public function notifyExpenseCreated($expense, $user)
    {
        $hasGlobalEnabled = $this->isNotificationEnabled('expenses');
        $hasUserEnabled = $this->hasUserNotificationEnabled('expenses');

        if (!$hasGlobalEnabled && !$hasUserEnabled) {
            return false;
        }

        $message = "💸 <b>New Expense Recorded</b>\n";
        $message .= "━━━━━━━━━━━━━━━━━━━━\n";
        $message .= "📋 Reference: {$expense->Ref}\n";
        $message .= "🏷 Category: " . ($expense->expense_category ? $expense->expense_category->name : 'N/A') . "\n";
        $message .= "🏪 Warehouse: " . ($expense->warehouse ? $expense->warehouse->name : 'N/A') . "\n";
        $message .= "💰 Amount: " . number_format($expense->amount, 2) . " ETB\n";
        $message .= "📝 Details: " . ($expense->details ?: 'N/A') . "\n";
        $message .= "👷 Created by: {$user->username}\n";
        $message .= "📅 Date: " . $this->formatDateTime($expense->date) . " EAT\n";
        $message .= "━━━━━━━━━━━━━━━━━━━━";

        return $this->sendNotification($message, 'HTML', 'expenses');
    }

    /**
     * Notify about new transfer
     */
    public function notifyTransferCreated($transfer, $user)
    {
        $hasGlobalEnabled = $this->isNotificationEnabled('transfers');
        $hasUserEnabled = $this->hasUserNotificationEnabled('transfers');

        if (!$hasGlobalEnabled && !$hasUserEnabled) {
            return false;
        }

        $message = "🔁 <b>New Stock Transfer</b>\n";
        $message .= "━━━━━━━━━━━━━━━━━━━━\n";
        $message .= "📋 Reference: {$transfer->Ref}\n";
        $message .= "🏪 From: " . ($transfer->from_warehouse ? $transfer->from_warehouse->name : 'N/A') . "\n";
        $message .= "🏪 To: " . ($transfer->to_warehouse ? $transfer->to_warehouse->name : 'N/A') . "\n";
        $message .= "📦 Items: {$transfer->items}\n";
        $message .= "💰 Grand Total (Cost): " . number_format($transfer->GrandTotal, 2) . " ETB\n";
        $message .= "📊 Status: {$transfer->statut}\n";
        $message .= "👷 Created by: {$user->username}\n";
        $message .= "📅 Date: " . $this->formatDateTime($transfer->date) . " EAT\n";
        $message .= "━━━━━━━━━━━━━━━━━━━━";

        return $this->sendNotification($message, 'HTML', 'transfers');
    }

    /**
     * Notify about sale return
     */
    public function notifySaleReturn($saleReturn, $user)
    {
        $hasGlobalEnabled = $this->isNotificationEnabled('sales');
        $hasUserEnabled = $this->hasUserNotificationEnabled('sales');

        if (!$hasGlobalEnabled && !$hasUserEnabled) {
            return false;
        }

        $message = "↩️ <b>Sale Return Created</b>\n";
        $message .= "━━━━━━━━━━━━━━━━━━━━\n";
        $message .= "📋 Reference: {$saleReturn->Ref}\n";
        $message .= "👤 Customer: " . ($saleReturn->client ? $saleReturn->client->name : 'N/A') . "\n";
        $message .= "💰 Grand Total: " . number_format($saleReturn->GrandTotal, 2) . " ETB\n";
        $message .= "👷 Created by: {$user->username}\n";
        $message .= "📅 Date: " . $this->formatDateTime($saleReturn->date) . " EAT\n";
        $message .= "━━━━━━━━━━━━━━━━━━━━";

        return $this->sendNotification($message, 'HTML', 'sales');
    }

    /**
     * Notify about purchase return
     */
    public function notifyPurchaseReturn($purchaseReturn, $user)
    {
        $hasGlobalEnabled = $this->isNotificationEnabled('purchases');
        $hasUserEnabled = $this->hasUserNotificationEnabled('purchases');

        if (!$hasGlobalEnabled && !$hasUserEnabled) {
            return false;
        }

        $message = "↩️ <b>Purchase Return Created</b>\n";
        $message .= "━━━━━━━━━━━━━━━━━━━━\n";
        $message .= "📋 Reference: {$purchaseReturn->Ref}\n";
        $message .= "🏢 Supplier: " . ($purchaseReturn->provider ? $purchaseReturn->provider->name : 'N/A') . "\n";
        $message .= "💰 Grand Total: " . number_format($purchaseReturn->GrandTotal, 2) . " ETB\n";
        $message .= "👷 Created by: {$user->username}\n";
        $message .= "📅 Date: " . $this->formatDateTime($purchaseReturn->date) . " EAT\n";
        $message .= "━━━━━━━━━━━━━━━━━━━━";

        return $this->sendNotification($message, 'HTML', 'purchases');
    }

    /**
     * Notify about bank transaction
     */
    public function notifyBankTransaction($bankTransaction, $user)
    {
        $hasGlobalEnabled = $this->isNotificationEnabled('bank_transactions');
        $hasUserEnabled = $this->hasUserNotificationEnabled('bank_transactions');

        if (!$hasGlobalEnabled && !$hasUserEnabled) {
            return false;
        }

        $typeEmoji = '';
        $typeLabel = '';
        switch ($bankTransaction->type) {
            case 'deposit':
                $typeEmoji = '💰';
                $typeLabel = 'Deposit';
                break;
            case 'withdrawal':
                $typeEmoji = '💸';
                $typeLabel = 'Withdrawal';
                break;
            case 'transfer':
                $typeEmoji = '🔄';
                $typeLabel = 'Transfer';
                break;
            default:
                $typeEmoji = '🏦';
                $typeLabel = ucfirst($bankTransaction->type);
        }

        $message = "{$typeEmoji} <b>Bank Transaction: {$typeLabel}</b>\n";
        $message .= "━━━━━━━━━━━━━━━━━━━━\n";
        $message .= "📋 Reference: {$bankTransaction->Ref}\n";
        $message .= "🏦 Bank Account: " . ($bankTransaction->bankAccount ? $bankTransaction->bankAccount->bank_name . ' - ' . $bankTransaction->bankAccount->account_name : 'N/A') . "\n";
        
        if ($bankTransaction->type === 'transfer' && $bankTransaction->toBankAccount) {
            $message .= "➡️ To Account: " . $bankTransaction->toBankAccount->bank_name . ' - ' . $bankTransaction->toBankAccount->account_name . "\n";
        }
        
        $message .= "💰 Amount: " . number_format($bankTransaction->amount, 2) . " ETB\n";
        $message .= "💵 Balance After: " . number_format($bankTransaction->bankAccount ? $bankTransaction->bankAccount->balance : 0, 2) . " ETB\n";
        
        if ($bankTransaction->description) {
            $message .= "📝 Description: {$bankTransaction->description}\n";
        }
        
        $message .= "👷 Created by: {$user->username}\n";
        $message .= "📅 Date: " . $this->formatDateTime($bankTransaction->transaction_date) . " EAT\n";
        $message .= "━━━━━━━━━━━━━━━━━━━━";

        return $this->sendNotification($message, 'HTML', 'bank_transactions');
    }

    /**
     * Notify about sale deleted
     */
    public function notifySaleDeleted($sale, $user)
    {
        $hasGlobalEnabled = $this->isNotificationEnabled('sales');
        $hasUserEnabled = $this->hasUserNotificationEnabled('sales');

        if (!$hasGlobalEnabled && !$hasUserEnabled) {
            return false;
        }

        $message = "🗑️ <b>Sale Deleted</b>\n";
        $message .= "━━━━━━━━━━━━━━━━━━━━\n";
        $message .= "📋 Reference: {$sale->Ref}\n";
        $message .= "👤 Customer: " . ($sale->client ? $sale->client->name : 'N/A') . "\n";
        $message .= "💰 Grand Total: " . number_format($sale->GrandTotal, 2) . " ETB\n";
        $message .= "💵 Paid: " . number_format($sale->paid_amount ?? 0, 2) . " ETB\n";
        $message .= "📊 Due: " . number_format($sale->GrandTotal - ($sale->paid_amount ?? 0), 2) . " ETB\n";
        $message .= "👷 Deleted by: {$user->username}\n";
        $message .= "📅 Original Date: " . $this->formatDateTime($sale->date) . " EAT\n";
        $message .= "⚠️ <i>This transaction has been reversed/deleted</i>\n";
        $message .= "━━━━━━━━━━━━━━━━━━━━";

        return $this->sendNotification($message, 'HTML', 'sales');
    }

    /**
     * Notify about purchase deleted
     */
    public function notifyPurchaseDeleted($purchase, $user)
    {
        $hasGlobalEnabled = $this->isNotificationEnabled('purchases');
        $hasUserEnabled = $this->hasUserNotificationEnabled('purchases');

        if (!$hasGlobalEnabled && !$hasUserEnabled) {
            return false;
        }

        $message = "🗑️ <b>Purchase Deleted</b>\n";
        $message .= "━━━━━━━━━━━━━━━━━━━━\n";
        $message .= "📋 Reference: {$purchase->Ref}\n";
        $message .= "🏢 Supplier: " . ($purchase->provider ? $purchase->provider->name : 'N/A') . "\n";
        $message .= "💰 Grand Total: " . number_format($purchase->GrandTotal, 2) . " ETB\n";
        $message .= "💵 Paid: " . number_format($purchase->paid_amount ?? 0, 2) . " ETB\n";
        $message .= "📊 Due: " . number_format($purchase->GrandTotal - ($purchase->paid_amount ?? 0), 2) . " ETB\n";
        $message .= "👷 Deleted by: {$user->username}\n";
        $message .= "📅 Original Date: " . $this->formatDateTime($purchase->date) . " EAT\n";
        $message .= "⚠️ <i>This transaction has been reversed/deleted</i>\n";
        $message .= "━━━━━━━━━━━━━━━━━━━━";

        return $this->sendNotification($message, 'HTML', 'purchases');
    }

    /**
     * Notify about expense deleted
     */
    public function notifyExpenseDeleted($expense, $user)
    {
        $hasGlobalEnabled = $this->isNotificationEnabled('expenses');
        $hasUserEnabled = $this->hasUserNotificationEnabled('expenses');

        if (!$hasGlobalEnabled && !$hasUserEnabled) {
            return false;
        }

        $message = "🗑️ <b>Expense Deleted</b>\n";
        $message .= "━━━━━━━━━━━━━━━━━━━━\n";
        $message .= "📋 Reference: {$expense->Ref}\n";
        $message .= "🏷 Category: " . ($expense->expense_category ? $expense->expense_category->name : 'N/A') . "\n";
        $message .= "🏪 Warehouse: " . ($expense->warehouse ? $expense->warehouse->name : 'N/A') . "\n";
        $message .= "💰 Amount: " . number_format($expense->amount, 2) . " ETB\n";
        $message .= "📝 Details: " . ($expense->details ?: 'N/A') . "\n";
        $message .= "👷 Deleted by: {$user->username}\n";
        $message .= "📅 Original Date: " . $this->formatDateTime($expense->date) . " EAT\n";
        $message .= "⚠️ <i>This transaction has been reversed/deleted</i>\n";
        $message .= "━━━━━━━━━━━━━━━━━━━━";

        return $this->sendNotification($message, 'HTML', 'expenses');
    }

    /**
     * Notify about bank transaction deleted
     */
    public function notifyBankTransactionDeleted($bankTransaction, $user)
    {
        $hasGlobalEnabled = $this->isNotificationEnabled('bank_transactions');
        $hasUserEnabled = $this->hasUserNotificationEnabled('bank_transactions');

        if (!$hasGlobalEnabled && !$hasUserEnabled) {
            return false;
        }

        $typeEmoji = '';
        $typeLabel = '';
        switch ($bankTransaction->type) {
            case 'deposit':
                $typeEmoji = '💰';
                $typeLabel = 'Deposit';
                break;
            case 'withdrawal':
                $typeEmoji = '💸';
                $typeLabel = 'Withdrawal';
                break;
            case 'transfer':
                $typeEmoji = '🔄';
                $typeLabel = 'Transfer';
                break;
            default:
                $typeEmoji = '🏦';
                $typeLabel = ucfirst($bankTransaction->type);
        }

        $message = "🗑️ <b>Bank Transaction Deleted: {$typeLabel}</b>\n";
        $message .= "━━━━━━━━━━━━━━━━━━━━\n";
        $message .= "📋 Reference: {$bankTransaction->Ref}\n";
        $message .= "🏦 Bank Account: " . ($bankTransaction->bankAccount ? $bankTransaction->bankAccount->bank_name . ' - ' . $bankTransaction->bankAccount->account_name : 'N/A') . "\n";
        
        if ($bankTransaction->type === 'transfer' && $bankTransaction->toBankAccount) {
            $message .= "➡️ To Account: " . $bankTransaction->toBankAccount->bank_name . ' - ' . $bankTransaction->toBankAccount->account_name . "\n";
        }
        
        $message .= "💰 Amount: " . number_format($bankTransaction->amount, 2) . " ETB\n";
        $message .= "💵 Balance After Reversal: " . number_format($bankTransaction->bankAccount ? $bankTransaction->bankAccount->balance : 0, 2) . " ETB\n";
        
        if ($bankTransaction->description) {
            $message .= "📝 Description: {$bankTransaction->description}\n";
        }
        
        $message .= "👷 Deleted by: {$user->username}\n";
        $message .= "📅 Original Date: " . $this->formatDateTime($bankTransaction->transaction_date) . " EAT\n";
        $message .= "⚠️ <i>This transaction has been reversed/deleted</i>\n";
        $message .= "━━━━━━━━━━━━━━━━━━━━";

        return $this->sendNotification($message, 'HTML', 'bank_transactions');
    }
}

