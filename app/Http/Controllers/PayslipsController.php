<?php

namespace App\Http\Controllers;

use App\Models\Payslip;
use App\Models\BankAccount;
use App\Models\BankTransaction;
use App\Models\Role;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;

class PayslipsController extends BaseController
{
    //-------------- Show All Payslips -----------\\

    public function index(Request $request)
    {
        $this->authorizeForUser($request->user('api'), 'view', Payslip::class);

        $query = Payslip::with(['bankAccount', 'bankTransaction', 'user'])
            ->where('deleted_at', '=', null);

        // Filter by bank_account_id if provided
        if ($request->has('bank_account_id') && $request->bank_account_id) {
            $query->where('bank_account_id', $request->bank_account_id);
        }

        // Only get payslips that are not already linked to a transaction (optional)
        // This allows selecting payslips that haven't been attached to transactions yet
        if ($request->has('unlinked_only') && $request->unlinked_only) {
            $query->whereNull('bank_transaction_id');
        }

        $payslips = $query->orderBy('payslip_date', 'desc')
            ->orderBy('id', 'desc')
            ->get();

        return response()->json([
            'payslips' => $payslips,
        ]);
    }

    //-------------- Store New Payslip -----------\\

    public function store(Request $request)
    {
        $this->authorizeForUser($request->user('api'), 'create', Payslip::class);

        request()->validate([
            'payslip.bank_account_id' => 'nullable|exists:bank_accounts,id',
            'payslip.bank_transaction_id' => 'nullable|exists:bank_transactions,id',
            'payslip.payslip_date' => 'required|date',
            'payslip.amount' => 'required|numeric|min:0',
            'payslip.file' => 'required|file|mimes:pdf,jpg,jpeg,png|max:10240', // 10MB max
            'payslip.notes' => 'nullable|string',
        ]);

        DB::beginTransaction();
        try {
            // Handle file upload
            $file = $request->file('payslip.file');
            $fileName = time() . '_' . uniqid() . '.' . $file->getClientOriginalExtension();
            $filePath = $file->storeAs('payslips', $fileName, 'public');

            // Generate payslip number
            $payslipNumber = $this->getNumberOrder();

            // Create payslip
            $payslip = Payslip::create([
                'payslip_number' => $payslipNumber,
                'bank_account_id' => $request['payslip']['bank_account_id'] ?? null,
                'bank_transaction_id' => $request['payslip']['bank_transaction_id'] ?? null,
                'user_id' => Auth::user()->id,
                'payslip_date' => $request['payslip']['payslip_date'],
                'amount' => $request['payslip']['amount'],
                'file_path' => $filePath,
                'notes' => $request['payslip']['notes'] ?? null,
            ]);

            DB::commit();
            return response()->json(['success' => true, 'payslip' => $payslip]);
        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json(['success' => false, 'message' => $e->getMessage()], 400);
        }
    }

    //-------------- Show Payslip -----------\\

    public function show($id)
    {
        $payslip = Payslip::with(['bankAccount', 'bankTransaction', 'user'])
            ->where('deleted_at', '=', null)
            ->findOrFail($id);

        return response()->json([
            'payslip' => $payslip,
        ]);
    }

    //-------------- Delete Payslip -----------\\

    public function destroy(Request $request, $id)
    {
        $this->authorizeForUser($request->user('api'), 'delete', Payslip::class);
        
        $payslip = Payslip::where('deleted_at', '=', null)
            ->findOrFail($id);

        DB::beginTransaction();
        try {
            // Delete file if exists
            if ($payslip->file_path && Storage::disk('public')->exists($payslip->file_path)) {
                Storage::disk('public')->delete($payslip->file_path);
            }

            $payslip->update([
                'deleted_at' => Carbon::now(),
            ]);

            DB::commit();
            return response()->json(['success' => true]);
        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json(['success' => false, 'message' => $e->getMessage()], 400);
        }
    }

    //-------------- Download Payslip File -----------\\

    public function download(Request $request, $id)
    {
        $this->authorizeForUser($request->user('api'), 'view', Payslip::class);
        
        $payslip = Payslip::where('deleted_at', '=', null)
            ->findOrFail($id);

        if (!$payslip->file_path || !Storage::disk('public')->exists($payslip->file_path)) {
            return response()->json(['success' => false, 'message' => 'File not found'], 404);
        }

        return Storage::disk('public')->download($payslip->file_path);
    }

    //--------------- Reference Number of Payslip ----------------

    public function getNumberOrder()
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
}

