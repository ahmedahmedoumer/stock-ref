# Implementation Plan: Payment Management for Edit Sale and Purchase

## Overview
This document outlines the implementation plan for ensuring proper payment handling when editing sales and purchases, including payment status, payment method, bank account selection, payment amounts, and automatic bank transaction creation when payment amounts change.

---

## 1. EDIT SALE PAGE IMPLEMENTATION

### 1.1 Frontend Changes (`resources/src/views/app/pages/sales/edit_sale.vue`)

#### 1.1.1 Add Payment Section to Edit Form
- **Location**: After the notes field, before submit button
- **Fields to Add**:
  - Payment Status (read-only display: paid/partial/unpaid)
  - Payment Method/Choice dropdown (Cash, Bank Transfer, Credit Card)
  - Bank Account dropdown (visible only when "Bank Transfer" is selected)
  - Paying Amount input field
  - Received Amount input field
  - Change Amount (calculated, read-only)
  - Notes field for payment

#### 1.1.2 Data Structure Updates
```javascript
data() {
  return {
    // ... existing data
    payment: {
      status: '', // 'paid', 'partial', 'unpaid'
      Reglement: '', // 'Cash', 'bank transfer', 'credit card'
      bank_account_id: null,
      montant: 0, // paying amount
      received_amount: 0,
      change: 0,
      notes: ''
    },
    existing_payments: [], // Array of existing payment records
    bank_accounts: [] // List of available bank accounts
  }
}
```

#### 1.1.3 Methods to Add
- `loadPaymentData()` - Load existing payment information when editing
- `calculateChange()` - Calculate change amount (received - paying)
- `loadBankAccounts()` - Fetch available bank accounts
- `onPaymentMethodChange()` - Show/hide bank account dropdown
- `validatePaymentAmount()` - Ensure paying amount doesn't exceed due amount

#### 1.1.4 Update Submit Method
- Include payment data in the update request
- Send payment information to backend for processing

---

### 1.2 Backend Changes (`app/Http/Controllers/SalesController.php`)

#### 1.2.1 Update `edit()` Method
- Include existing payment records in response
- Include bank accounts list
- Include current payment status and amounts

#### 1.2.2 Update `update()` Method
**Key Logic**:
1. Calculate old total paid amount (sum of all existing payments)
2. Get new payment amount from request
3. Calculate difference: `$amount_difference = $new_payment_amount - $old_total_paid`
4. Update payment status based on new total paid vs GrandTotal
5. Handle bank transaction creation/update:
   - If amount increased: Create deposit transaction (for sales)
   - If amount decreased: Create withdrawal transaction (reverse the deposit)
   - If payment method changed to/from bank transfer: Handle accordingly
6. Update or create payment records
7. Update sale payment status

**Transaction Logic**:
```php
// Calculate old total paid
$old_total_paid = $current_Sale->paid_amount;

// Get new payment amount from request
$new_payment_amount = $request->has('payment_amount') ? $request->payment_amount : $old_total_paid;

// Calculate difference
$amount_difference = $new_payment_amount - $old_total_paid;

// If amount changed and payment method is bank transfer
if ($amount_difference != 0 && $request->payment_method == 'bank transfer') {
    if ($amount_difference > 0) {
        // Amount increased - create deposit transaction
        // Description: "Sale Payment Adjustment - Increased by {amount} - Sale {Ref}"
    } else {
        // Amount decreased - create withdrawal transaction (reverse)
        // Description: "Sale Payment Adjustment - Decreased by {amount} - Sale {Ref}"
    }
}
```

---

## 2. EDIT PURCHASE PAGE IMPLEMENTATION

### 2.1 Frontend Changes (`resources/src/views/app/pages/purchases/edit_purchase.vue`)

#### 2.1.1 Add Payment Section to Edit Form
- Same structure as Sale edit page
- Payment Status display
- Payment Method dropdown
- Bank Account dropdown (when bank transfer selected)
- Paying Amount, Received Amount, Change fields
- Payment Notes

#### 2.1.2 Data Structure Updates
```javascript
data() {
  return {
    // ... existing data
    payment: {
      status: '',
      Reglement: '',
      bank_account_id: null,
      montant: 0,
      received_amount: 0,
      change: 0,
      notes: ''
    },
    existing_payments: [],
    bank_accounts: []
  }
}
```

#### 2.1.3 Methods to Add
- Same methods as Sale edit page
- `loadPaymentData()`
- `calculateChange()`
- `loadBankAccounts()`
- `onPaymentMethodChange()`
- `validatePaymentAmount()`

---

### 2.2 Backend Changes (`app/Http/Controllers/PurchasesController.php`)

#### 2.2.1 Update `edit()` Method
- Include existing payment records
- Include bank accounts list
- Include current payment status

#### 2.2.2 Update `update()` Method
**Key Logic** (Similar to Sale but with withdrawal logic):
1. Calculate old total paid amount
2. Get new payment amount from request
3. Calculate difference
4. Handle bank transaction:
   - If amount increased: Create withdrawal transaction (for purchases)
   - If amount decreased: Create deposit transaction (reverse the withdrawal)
5. Update payment records
6. Update purchase payment status

**Transaction Logic**:
```php
// For Purchase - withdrawals when paying
if ($amount_difference != 0 && $request->payment_method == 'bank transfer') {
    if ($amount_difference > 0) {
        // Amount increased - create withdrawal transaction
        // Description: "Purchase Payment Adjustment - Increased by {amount} - Purchase {Ref}"
    } else {
        // Amount decreased - create deposit transaction (reverse)
        // Description: "Purchase Payment Adjustment - Decreased by {amount} - Purchase {Ref}"
    }
}
```

---

## 3. PAYMENT UPDATE CONTROLLER CHANGES

### 3.1 PaymentSalesController Update (`app/Http/Controllers/PaymentSalesController.php`)

#### 3.1.1 Enhance `update()` Method
**Current Issues**:
- Doesn't handle bank_account_id
- Doesn't create/update bank transactions when amount changes
- Doesn't handle payment method changes

**Required Changes**:
1. Store old payment amount before update
2. Calculate difference after update
3. Handle bank transaction creation:
   - If old payment had bank transfer and new doesn't: Reverse transaction
   - If new payment has bank transfer and old didn't: Create transaction
   - If both have bank transfer but amount changed: Create adjustment transaction
4. Update bank_account_id in payment record
5. Handle bank account balance updates

**Implementation**:
```php
public function update(Request $request, $id)
{
    \DB::transaction(function () use ($id, $request) {
        $payment = PaymentSale::findOrFail($id);
        $old_amount = $payment->montant;
        $old_method = $payment->Reglement;
        $old_bank_account_id = $payment->bank_account_id;
        
        $sale = Sale::find($payment->sale_id);
        $old_total_paid = $sale->paid_amount - $old_amount;
        $new_total_paid = $old_total_paid + $request['montant'];
        
        // Calculate amount difference
        $amount_difference = $request['montant'] - $old_amount;
        
        // Handle bank transactions
        // Case 1: Old was bank transfer, new is not
        if ($old_method == 'bank transfer' && $request['Reglement'] != 'bank transfer') {
            // Reverse the old transaction (create deposit to reverse withdrawal)
            // Actually for sales, old would be deposit, so reverse with withdrawal
            $this->reverseBankTransaction($old_bank_account_id, $old_amount, $sale, 'deposit');
        }
        
        // Case 2: New is bank transfer, old was not
        if ($request['Reglement'] == 'bank transfer' && $old_method != 'bank transfer') {
            // Create new bank transaction
            $this->createBankTransaction($request->bank_account_id, $request['montant'], $sale, 'deposit');
        }
        
        // Case 3: Both are bank transfer
        if ($request['Reglement'] == 'bank transfer' && $old_method == 'bank transfer') {
            // If bank account changed
            if ($old_bank_account_id != $request->bank_account_id) {
                // Reverse old account transaction
                $this->reverseBankTransaction($old_bank_account_id, $old_amount, $sale, 'deposit');
                // Create new account transaction
                $this->createBankTransaction($request->bank_account_id, $request['montant'], $sale, 'deposit');
            } else if ($amount_difference != 0) {
                // Same account, different amount - create adjustment
                if ($amount_difference > 0) {
                    $this->createBankTransaction($request->bank_account_id, $amount_difference, $sale, 'deposit', 'Payment Sale Adjustment - Increased');
                } else {
                    $this->reverseBankTransaction($request->bank_account_id, abs($amount_difference), $sale, 'deposit');
                }
            }
        }
        
        // Update payment record
        $payment->update([
            'date' => $request['date'],
            'Reglement' => $request['Reglement'],
            'montant' => $request['montant'],
            'change' => $request['change'],
            'notes' => $request['notes'],
            'bank_account_id' => $request->has('bank_account_id') ? $request->bank_account_id : null,
        ]);
        
        // Update sale payment status
        $due = $sale->GrandTotal - $new_total_paid;
        if ($due === 0.0 || $due < 0.0) {
            $payment_statut = 'paid';
        } else if ($due !== $sale->GrandTotal) {
            $payment_statut = 'partial';
        } else {
            $payment_statut = 'unpaid';
        }
        
        $sale->update([
            'paid_amount' => $new_total_paid,
            'payment_statut' => $payment_statut,
        ]);
    }, 10);
}
```

---

### 3.2 PaymentPurchasesController Update (`app/Http/Controllers/PaymentPurchasesController.php`)

#### 3.2.1 Enhance `update()` Method
- Similar logic to PaymentSalesController but with withdrawal transactions
- For purchases: withdrawals when paying, deposits when reversing

**Key Differences**:
- Purchase payments create **withdrawal** transactions
- When reversing: create **deposit** transactions
- When amount increases: create additional **withdrawal**
- When amount decreases: create **deposit** to reverse

---

## 4. BANK TRANSACTION HELPER METHODS

### 4.1 Create Helper Methods in Controllers

#### 4.1.1 `createBankTransaction()`
```php
private function createBankTransaction($bankAccountId, $amount, $saleOrPurchase, $type, $descriptionPrefix = '')
{
    $bankAccount = BankAccount::where('deleted_at', '=', null)
        ->where('id', $bankAccountId)
        ->firstOrFail();
    
    // For purchases, check sufficient funds
    if ($type == 'withdrawal' && $bankAccount->balance < $amount) {
        throw new \Exception('Insufficient funds in bank account. Available balance: ' . number_format($bankAccount->balance, 2));
    }
    
    $ref = app('App\Http\Controllers\BankTransactionsController')->getNumberOrder($type);
    
    $description = $descriptionPrefix ?: ($type == 'deposit' ? 'Payment Sale' : 'Payment Purchase');
    if ($saleOrPurchase instanceof Sale) {
        $description .= ' - ' . $saleOrPurchase->Ref . ' (Client: ' . $saleOrPurchase->client->name . ')';
    } else {
        $description .= ' - ' . $saleOrPurchase->Ref . ' (Provider: ' . $saleOrPurchase->provider->name . ')';
    }
    
    $bankTransaction = BankTransaction::create([
        'Ref' => $ref,
        'bank_account_id' => $bankAccountId,
        'to_bank_account_id' => null,
        'type' => $type,
        'amount' => $amount,
        'transaction_date' => Carbon::now(),
        'description' => $description,
        'user_id' => Auth::user()->id,
    ]);
    
    // Update bank account balance
    if ($type == 'deposit') {
        $bankAccount->balance += $amount;
    } else {
        $bankAccount->balance -= $amount;
    }
    $bankAccount->save();
    
    return $bankTransaction;
}
```

#### 4.1.2 `reverseBankTransaction()`
```php
private function reverseBankTransaction($bankAccountId, $amount, $saleOrPurchase, $originalType)
{
    // Reverse means: if original was deposit, create withdrawal; if original was withdrawal, create deposit
    $reverseType = $originalType == 'deposit' ? 'withdrawal' : 'deposit';
    
    $description = 'Payment Adjustment - Reversal';
    if ($saleOrPurchase instanceof Sale) {
        $description .= ' - Sale ' . $saleOrPurchase->Ref;
    } else {
        $description .= ' - Purchase ' . $saleOrPurchase->Ref;
    }
    
    return $this->createBankTransaction($bankAccountId, $amount, $saleOrPurchase, $reverseType, $description);
}
```

---

## 5. DATABASE CONSIDERATIONS

### 5.1 Migration Already Exists
- `2026_01_26_000000_add_bank_account_id_to_payment_tables.php` already adds `bank_account_id` to `payment_sales` and `payment_purchases` tables
- No additional migration needed

### 5.2 Model Updates
- `PaymentSale` model already includes `bank_account_id` in fillable
- `PaymentPurchase` model already includes `bank_account_id` in fillable
- No model changes needed

---

## 6. API ROUTES

### 6.1 Existing Routes (No Changes Needed)
- `PUT /api/sales/{id}` - Update sale (will include payment data)
- `PUT /api/purchases/{id}` - Update purchase (will include payment data)
- `PUT /api/payment_sales/{id}` - Update payment sale
- `PUT /api/payment_purchases/{id}` - Update payment purchase
- `GET /api/bank_accounts` - Get bank accounts (if not exists, need to create)

### 6.2 New Route (If Needed)
- `GET /api/bank_accounts` - List all active bank accounts

---

## 7. IMPLEMENTATION STEPS

### Phase 1: Backend - Payment Update Controllers
1. ✅ Update `PaymentSalesController::update()` method
   - Add bank_account_id handling
   - Add bank transaction creation logic
   - Add amount difference calculation
   - Add descriptive transaction descriptions

2. ✅ Update `PaymentPurchasesController::update()` method
   - Same as above but with withdrawal logic

3. ✅ Create helper methods for bank transactions
   - `createBankTransaction()`
   - `reverseBankTransaction()`

### Phase 2: Backend - Sale/Purchase Update Controllers
4. ✅ Update `SalesController::edit()` method
   - Include existing payments in response
   - Include bank accounts list

5. ✅ Update `SalesController::update()` method
   - Handle payment data from request
   - Calculate payment amount differences
   - Create/update bank transactions

6. ✅ Update `PurchasesController::edit()` method
   - Include existing payments in response
   - Include bank accounts list

7. ✅ Update `PurchasesController::update()` method
   - Handle payment data from request
   - Calculate payment amount differences
   - Create/update bank transactions

### Phase 3: Frontend - Edit Sale Page
8. ✅ Add payment section to edit form
9. ✅ Add payment data fields
10. ✅ Add bank account dropdown
11. ✅ Add payment calculation logic
12. ✅ Update submit method to include payment data

### Phase 4: Frontend - Edit Purchase Page
13. ✅ Add payment section to edit form
14. ✅ Add payment data fields
15. ✅ Add bank account dropdown
16. ✅ Add payment calculation logic
17. ✅ Update submit method to include payment data

### Phase 5: Testing
18. ✅ Test sale edit with payment increase
19. ✅ Test sale edit with payment decrease
20. ✅ Test purchase edit with payment increase
21. ✅ Test purchase edit with payment decrease
22. ✅ Test payment method changes
23. ✅ Test bank account changes
24. ✅ Test transaction descriptions

---

## 8. TRANSACTION DESCRIPTION FORMATS

### 8.1 Sale Payment Transactions
- **Initial Payment**: `"Payment Sale - {Sale Ref} (Client: {Client Name})"`
- **Amount Increase**: `"Sale Payment Adjustment - Increased by {amount} - Sale {Ref} (Client: {Client Name})"`
- **Amount Decrease**: `"Sale Payment Adjustment - Decreased by {amount} - Sale {Ref} (Client: {Client Name})"`
- **Payment Reversal**: `"Payment Adjustment - Reversal - Sale {Ref} (Client: {Client Name})"`

### 8.2 Purchase Payment Transactions
- **Initial Payment**: `"Payment Purchase - {Purchase Ref} (Provider: {Provider Name})"`
- **Amount Increase**: `"Purchase Payment Adjustment - Increased by {amount} - Purchase {Ref} (Provider: {Provider Name})"`
- **Amount Decrease**: `"Purchase Payment Adjustment - Decreased by {amount} - Purchase {Ref} (Provider: {Provider Name})"`
- **Payment Reversal**: `"Payment Adjustment - Reversal - Purchase {Ref} (Provider: {Provider Name})"`

---

## 9. EDGE CASES TO HANDLE

1. **Payment amount exceeds GrandTotal**: Show warning, allow but mark as overpaid
2. **Payment method change from bank transfer to cash**: Reverse bank transaction
3. **Payment method change from cash to bank transfer**: Create new bank transaction
4. **Bank account change**: Reverse old account transaction, create new account transaction
5. **Multiple payments**: Handle sum of all payments correctly
6. **Insufficient funds (purchase)**: Throw exception, rollback transaction
7. **Negative payment amount**: Validate and prevent
8. **Payment deletion**: Handle in separate delete method (already exists)

---

## 10. VALIDATION RULES

### 10.1 Frontend Validation
- Payment amount >= 0
- Payment amount <= due amount (or GrandTotal for new payments)
- Received amount >= paying amount
- Bank account required when payment method is "bank transfer"
- Change = received_amount - paying_amount

### 10.2 Backend Validation
- Payment amount >= 0
- Bank account exists and is active
- Sufficient funds check for purchase withdrawals
- Payment method is valid (Cash, bank transfer, credit card)

---

## 11. SUMMARY

This implementation ensures:
1. ✅ Payment information is visible and editable on edit pages
2. ✅ Payment status, method, bank account, and amounts are properly handled
3. ✅ Bank transactions are automatically created when payment amounts change
4. ✅ Descriptive transaction descriptions are used
5. ✅ Proper handling of increases and decreases in payment amounts
6. ✅ Bank account balance updates are accurate
7. ✅ Transaction history is maintained for audit purposes

---

## 12. FILES TO MODIFY

### Backend:
1. `app/Http/Controllers/SalesController.php`
2. `app/Http/Controllers/PurchasesController.php`
3. `app/Http/Controllers/PaymentSalesController.php`
4. `app/Http/Controllers/PaymentPurchasesController.php`
5. `app/Http/Controllers/BankAccountsController.php` (if exists, or create endpoint)

### Frontend:
1. `resources/src/views/app/pages/sales/edit_sale.vue`
2. `resources/src/views/app/pages/purchases/edit_purchase.vue`

### Models (No changes needed):
- `app/Models/PaymentSale.php` ✅
- `app/Models/PaymentPurchase.php` ✅
- `app/Models/BankTransaction.php` ✅

---

**End of Implementation Plan**

