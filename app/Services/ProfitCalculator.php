<?php

namespace App\Services;

use App\Models\Expense;
use App\Models\Product;
use App\Models\PurchaseDetail;
use App\Models\SaleDetail;
use App\Models\SaleReturnDetails;
use Carbon\Carbon;
use Illuminate\Support\Facades\DB;

class ProfitCalculator
{
    /**
     * Net cost of goods sold for a period.
     * FIFO and average both add shipment cost per unit and fall back to the
     * product's default cost when a sold quantity has no purchase left.
     */
    public function netCogs($from, $to, $warehouseId, array $warehouseIds)
    {
        $sales = $this->salesCogs($from, $to, $warehouseId, $warehouseIds);
        $returns = $this->returnCogs($from, $to, $warehouseId, $warehouseIds);

        return [
            'fifo' => $sales['fifo'] - $returns,
            'average' => $sales['average'] - $returns,
            'sales_fifo' => $sales['fifo'],
            'sales_average' => $sales['average'],
            'return_cost' => $returns,
        ];
    }

    /**
     * Expense amount that belongs to the report period.
     * Fixed expenses count in full on their date.
     * Range expenses are split evenly across the inclusive days and only the
     * days inside the report period are included.
     */
    public function expenseAmount($from, $to, $warehouseId, array $warehouseIds, $userId = null)
    {
        $expenses = Expense::query()
            ->where(function ($query) use ($warehouseId, $warehouseIds) {
                if ((int) $warehouseId !== 0) {
                    return $query->where('warehouse_id', $warehouseId);
                }
                return $query->whereIn('warehouse_id', $warehouseIds);
            })
            ->when($userId, function ($query) use ($userId) {
                return $query->where('user_id', $userId);
            })
            ->where(function ($query) use ($from, $to) {
                $query->where(function ($fixed) use ($from, $to) {
                    $fixed->where(function ($type) {
                        $type->whereNull('expense_type')->orWhere('expense_type', 'fixed');
                    })->whereBetween('date', [$from, $to]);
                })->orWhere(function ($range) use ($from, $to) {
                    $range->where('expense_type', 'range')
                        ->where('date', '<=', $to)
                        ->where(function ($end) use ($from) {
                            $end->whereNull('end_date')->orWhere('end_date', '>=', $from);
                        });
                });
            })
            ->get(['date', 'end_date', 'amount', 'expense_type']);

        $total = 0.0;
        foreach ($expenses as $expense) {
            $total += $this->expenseShare($expense, $from, $to);
        }

        return $total;
    }

    public function expenseShare($expense, $from, $to)
    {
        $periodStart = Carbon::parse($from)->startOfDay();
        $periodEnd = Carbon::parse($to)->startOfDay();
        $start = Carbon::parse($expense->date)->startOfDay();
        $type = $expense->expense_type ?: 'fixed';
        $end = $expense->end_date ? Carbon::parse($expense->end_date)->startOfDay() : null;

        if ($type !== 'range' || !$end || $end->lt($start)) {
            $day = $start->toDateString();
            if ($day >= $periodStart->toDateString() && $day <= $periodEnd->toDateString()) {
                return (float) $expense->amount;
            }
            return 0.0;
        }

        $days = $start->diffInDays($end) + 1;
        if ($days < 1) {
            return 0.0;
        }

        $overlapStart = $start->greaterThan($periodStart) ? $start->copy() : $periodStart->copy();
        $overlapEnd = $end->lessThan($periodEnd) ? $end->copy() : $periodEnd->copy();
        if ($overlapStart->gt($overlapEnd)) {
            return 0.0;
        }

        $overlapDays = $overlapStart->diffInDays($overlapEnd) + 1;

        return ((float) $expense->amount / $days) * $overlapDays;
    }

    private function salesCogs($from, $to, $warehouseId, array $warehouseIds)
    {
        $productIds = SaleDetail::whereBetween('date', [$from, $to])
            ->whereHas('sale', function ($query) use ($warehouseId, $warehouseIds) {
                $this->applyWarehouse($query, $warehouseId, $warehouseIds);
            })
            ->distinct()
            ->pluck('product_id');

        $defaultCosts = Product::whereIn('id', $productIds)->pluck('cost', 'id');

        $fifo = 0.0;
        $average = 0.0;

        foreach ($productIds as $productId) {
            $defaultCost = (float) ($defaultCosts[$productId] ?? 0);
            $layers = $this->purchaseLayers($productId, $warehouseId, $warehouseIds);
            $purchasedQty = 0.0;
            $purchasedValue = 0.0;
            foreach ($layers as $layer) {
                $purchasedQty += $layer['qty'];
                $purchasedValue += $layer['qty'] * $layer['cost'];
            }
            $averageUnit = $purchasedQty > 0 ? $purchasedValue / $purchasedQty : $defaultCost;

            $soldBefore = (float) SaleDetail::where('product_id', $productId)
                ->where('date', '<', $from)
                ->whereHas('sale', function ($query) use ($warehouseId, $warehouseIds) {
                    $this->applyWarehouse($query, $warehouseId, $warehouseIds);
                })
                ->sum('quantity');

            $this->consumeLayers($layers, $soldBefore, $defaultCost);

            $sales = SaleDetail::where('product_id', $productId)
                ->whereBetween('date', [$from, $to])
                ->whereHas('sale', function ($query) use ($warehouseId, $warehouseIds) {
                    $this->applyWarehouse($query, $warehouseId, $warehouseIds);
                })
                ->orderBy('date', 'asc')
                ->orderBy('id', 'asc')
                ->get(['quantity']);

            $periodQty = 0.0;
            foreach ($sales as $sale) {
                $qty = (float) $sale->quantity;
                $periodQty += $qty;
                $fifo += $this->consumeLayers($layers, $qty, $defaultCost);
            }

            $available = max(0, $purchasedQty - $soldBefore);
            $covered = min($periodQty, $available);
            $uncovered = $periodQty - $covered;
            $average += ($covered * $averageUnit) + ($uncovered * $defaultCost);
        }

        return [
            'fifo' => $fifo,
            'average' => $average,
        ];
    }

    private function returnCogs($from, $to, $warehouseId, array $warehouseIds)
    {
        $returnDetails = SaleReturnDetails::whereHas('SaleReturn', function ($query) use ($from, $to, $warehouseId, $warehouseIds) {
            $query->whereNull('deleted_at')->whereBetween('date', [$from, $to]);
            $this->applyWarehouse($query, $warehouseId, $warehouseIds);
        })->get(['product_id', 'quantity']);

        if ($returnDetails->isEmpty()) {
            return 0.0;
        }

        $productIds = $returnDetails->pluck('product_id')->unique()->values();
        $defaultCosts = Product::whereIn('id', $productIds)->pluck('cost', 'id');
        $total = 0.0;

        foreach ($returnDetails->groupBy('product_id') as $productId => $details) {
            $defaultCost = (float) ($defaultCosts[$productId] ?? 0);
            $layers = $this->purchaseLayers($productId, $warehouseId, $warehouseIds, $to);
            $purchasedQty = 0.0;
            $purchasedValue = 0.0;
            foreach ($layers as $layer) {
                $purchasedQty += $layer['qty'];
                $purchasedValue += $layer['qty'] * $layer['cost'];
            }
            $unitCost = $purchasedQty > 0 ? $purchasedValue / $purchasedQty : $defaultCost;
            $total += (float) $details->sum('quantity') * $unitCost;
        }

        return $total;
    }

    /**
     * Purchase layers with shipment split equally across every quantity on the purchase.
     */
    private function purchaseLayers($productId, $warehouseId, array $warehouseIds, $to = null)
    {
        $details = PurchaseDetail::query()
            ->join('purchases', 'purchases.id', '=', 'purchase_details.purchase_id')
            ->where('purchase_details.product_id', $productId)
            ->whereNull('purchases.deleted_at')
            ->when($to, function ($query) use ($to) {
                $query->where('purchases.date', '<=', $to);
            })
            ->where(function ($query) use ($warehouseId, $warehouseIds) {
                if ((int) $warehouseId !== 0) {
                    $query->where('purchases.warehouse_id', $warehouseId);
                } elseif (!empty($warehouseIds)) {
                    $query->whereIn('purchases.warehouse_id', $warehouseIds);
                }
            })
            ->orderBy('purchases.date', 'asc')
            ->orderBy('purchases.id', 'asc')
            ->orderBy('purchase_details.id', 'asc')
            ->get([
                'purchase_details.purchase_id',
                'purchase_details.quantity',
                'purchase_details.cost',
                'purchases.shipping',
            ]);

        $purchaseIds = $details->pluck('purchase_id')->unique()->values();
        $totals = collect();
        if ($purchaseIds->isNotEmpty()) {
            $totals = PurchaseDetail::whereIn('purchase_id', $purchaseIds)
                ->select('purchase_id', DB::raw('SUM(quantity) as total_qty'))
                ->groupBy('purchase_id')
                ->pluck('total_qty', 'purchase_id');
        }

        $layers = [];
        foreach ($details as $detail) {
            $totalQty = (float) ($totals[$detail->purchase_id] ?? 0);
            $shippingPerUnit = $totalQty > 0 ? ((float) $detail->shipping / $totalQty) : 0;
            $layers[] = [
                'qty' => (float) $detail->quantity,
                'cost' => (float) $detail->cost + $shippingPerUnit,
            ];
        }

        return $layers;
    }

    /**
     * Take quantity from the oldest purchase layers. Quantity with no purchase
     * left is valued at the product default cost.
     */
    private function consumeLayers(array &$layers, $quantity, $fallbackCost)
    {
        $remaining = (float) $quantity;
        $cost = 0.0;

        while ($remaining > 0.0000001 && count($layers) > 0) {
            if ($layers[0]['qty'] <= 0.0000001) {
                array_shift($layers);
                continue;
            }

            $take = min($remaining, $layers[0]['qty']);
            $cost += $take * $layers[0]['cost'];
            $layers[0]['qty'] -= $take;
            $remaining -= $take;

            if ($layers[0]['qty'] <= 0.0000001) {
                array_shift($layers);
            }
        }

        if ($remaining > 0.0000001) {
            $cost += $remaining * (float) $fallbackCost;
        }

        return $cost;
    }

    private function applyWarehouse($query, $warehouseId, array $warehouseIds)
    {
        $query->whereNull('deleted_at');
        if ((int) $warehouseId !== 0) {
            $query->where('warehouse_id', $warehouseId);
        } elseif (!empty($warehouseIds)) {
            $query->whereIn('warehouse_id', $warehouseIds);
        }

        return $query;
    }
}
