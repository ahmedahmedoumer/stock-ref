<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Commission extends Model
{
    protected $fillable = [
        'sale_id',
        'user_id',
        'product_id',
        'quantity_sold',
        'commission_units',
        'commission_amount',
        'paid_amount',
        'status',
        'paid_at',
    ];

    protected $casts = [
        'sale_id' => 'integer',
        'user_id' => 'integer',
        'product_id' => 'integer',
        'quantity_sold' => 'double',
        'commission_units' => 'integer',
        'commission_amount' => 'double',
        'paid_amount' => 'double',
        'paid_at' => 'datetime',
    ];

    public function sale()
    {
        return $this->belongsTo('App\Models\Sale');
    }

    public function user()
    {
        return $this->belongsTo('App\Models\User');
    }

    public function product()
    {
        return $this->belongsTo('App\Models\Product');
    }

    /**
     * Calculate commission based on product commission rules
     * 
     * @param Product $product
     * @param float $quantitySold
     * @param float $salePrice
     * @return array|null Returns ['commission_units' => int, 'commission_amount' => float] or null if no commission
     */
    public static function calculateCommission($product, $quantitySold, $salePrice)
    {
        // Check if commission is enabled for this product
        if (!$product->commission_enabled) {
            return null;
        }

        // Validate required fields
        if (!$product->commission_type || !$product->commission_value || !$product->commission_required_qty) {
            return null;
        }

        // Calculate commission units: floor(sold_quantity / commission_required_qty)
        $commissionUnits = floor($quantitySold / $product->commission_required_qty);

        // If commission_units <= 0, commission = 0
        if ($commissionUnits <= 0) {
            return [
                'commission_units' => 0,
                'commission_amount' => 0
            ];
        }

        // Calculate commission amount based on type
        if ($product->commission_type === 'fixed') {
            $commissionAmount = $commissionUnits * $product->commission_value;
        } else { // percentage
            $commissionAmount = $commissionUnits * 
                ($product->commission_required_qty * $salePrice * $product->commission_value / 100);
        }

        return [
            'commission_units' => $commissionUnits,
            'commission_amount' => round($commissionAmount, 2)
        ];
    }

    /**
     * Update status based on paid_amount
     */
    public function updateStatus()
    {
        if ($this->paid_amount >= $this->commission_amount) {
            $this->status = 'paid';
            if (!$this->paid_at) {
                $this->paid_at = now();
            }
        } elseif ($this->paid_amount > 0) {
            $this->status = 'partial';
        } else {
            $this->status = 'unpaid';
            $this->paid_at = null;
        }
        $this->save();
    }
}
