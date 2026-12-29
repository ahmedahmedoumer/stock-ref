<?php

namespace App\Http\Controllers;

use App\Models\Product;
use App\Models\PackageRecipe;
use Illuminate\Http\Request;
use Illuminate\Pagination\LengthAwarePaginator;
use Illuminate\Pagination\Paginator;
use Illuminate\Validation\ValidationException;

class PackagesController extends BaseController
{
    //------------ Get ALL Packages --------------\\

    public function index(Request $request)
    {
        $this->authorizeForUser($request->user('api'), 'view', Product::class);

        $perPage = $request->limit;
        $pageStart = \Request::get('page', 1);
        $offSet = ($pageStart * $perPage) - $perPage;

        $packages = Product::with('category', 'brand', 'unit')
            ->where('deleted_at', '=', null)
            ->where('product_type', 'PACKAGE');

        // Search
        if ($request->search) {
            $packages->where(function ($query) use ($request) {
                $query->where('name', 'LIKE', "%{$request->search}%")
                    ->orWhere('code', 'LIKE', "%{$request->search}%");
            });
        }

        $totalRows = $packages->count();
        $packages = $packages->offset($offSet)
            ->limit($perPage)
            ->orderBy('id', 'desc')
            ->get();

        $data = [];
        foreach ($packages as $package) {
            $item['id'] = $package->id;
            $item['code'] = $package->code;
            $item['name'] = $package->name;
            $item['category'] = $package->category ? $package->category->name : '';
            $item['brand'] = $package->brand ? $package->brand->name : '';
            $item['price'] = $package->price;
            $item['cost'] = $package->cost;
            $item['unit'] = $package->unit ? $package->unit->name : '';
            
            // Get recipe products count
            $recipe_count = PackageRecipe::where('package_id', $package->id)
                ->where('deleted_at', null)
                ->count();
            $item['recipe_count'] = $recipe_count;

            $data[] = $item;
        }

        $collection = collect($data);
        $data_collection = $collection->slice($offSet, $perPage)->values();
        $packages = new LengthAwarePaginator($data_collection, $totalRows, $perPage, Paginator::resolveCurrentPage(), array('path' => Paginator::resolveCurrentPath()));

        return response()->json([
            'packages' => $packages,
            'totalRows' => $totalRows,
        ]);
    }

    //---------------- Show Form Create Package ---------------\\

    public function create(Request $request)
    {
        $this->authorizeForUser($request->user('api'), 'create', Product::class);

        // Get all SINGLE products for recipe
        $products = Product::where('deleted_at', null)
            ->where('product_type', 'SINGLE')
            ->get(['id', 'name', 'code', 'price', 'cost']);

        // Get all PACKAGE products
        $packages = Product::where('deleted_at', null)
            ->where('product_type', 'PACKAGE')
            ->get(['id', 'name', 'code']);

        return response()->json([
            'products' => $products,
            'packages' => $packages,
        ]);
    }

    //-------------- Store new Package Recipe  ---------------\\

    public function store(Request $request)
    {
        $this->authorizeForUser($request->user('api'), 'create', Product::class);

        try {
            $this->validate($request, [
                'package_id' => 'required|exists:products,id',
                'recipes' => 'required|array|min:1',
                'recipes.*.product_id' => 'required|exists:products,id',
                'recipes.*.quantity' => 'required|numeric|min:0.01',
            ]);

            \DB::transaction(function () use ($request) {
                // Delete existing recipes for this package
                PackageRecipe::where('package_id', $request->package_id)
                    ->where('deleted_at', null)
                    ->update(['deleted_at' => \Carbon\Carbon::now()]);

                // Create new recipes
                foreach ($request->recipes as $recipe) {
                    PackageRecipe::create([
                        'package_id' => $request->package_id,
                        'product_id' => $recipe['product_id'],
                        'quantity' => $recipe['quantity'],
                    ]);
                }
            }, 10);

            return response()->json(['success' => true]);

        } catch (ValidationException $e) {
            return response()->json([
                'status' => 422,
                'msg' => 'error',
                'errors' => $e->errors(),
            ], 422);
        }
    }

    //-------------- Get Package Recipes  ---------------\\

    public function show(Request $request, $id)
    {
        $this->authorizeForUser($request->user('api'), 'view', Product::class);

        $package = Product::where('id', $id)
            ->where('product_type', 'PACKAGE')
            ->where('deleted_at', null)
            ->firstOrFail();

        $recipes = PackageRecipe::with('product')
            ->where('package_id', $id)
            ->where('deleted_at', null)
            ->get();

        $recipe_data = [];
        foreach ($recipes as $recipe) {
            $item['id'] = $recipe->id;
            $item['product_id'] = $recipe->product_id;
            $item['product_name'] = $recipe->product ? $recipe->product->name : '';
            $item['product_code'] = $recipe->product ? $recipe->product->code : '';
            $item['quantity'] = $recipe->quantity;
            $recipe_data[] = $item;
        }

        return response()->json([
            'package' => $package,
            'recipes' => $recipe_data,
        ]);
    }

    //-------------- Update Package Recipe  ---------------\\

    public function update(Request $request, $id)
    {
        $this->authorizeForUser($request->user('api'), 'update', Product::class);

        try {
            $this->validate($request, [
                'recipes' => 'required|array|min:1',
                'recipes.*.product_id' => 'required|exists:products,id',
                'recipes.*.quantity' => 'required|numeric|min:0.01',
            ]);

            \DB::transaction(function () use ($request, $id) {
                // Delete existing recipes for this package
                PackageRecipe::where('package_id', $id)
                    ->where('deleted_at', null)
                    ->update(['deleted_at' => \Carbon\Carbon::now()]);

                // Create new recipes
                foreach ($request->recipes as $recipe) {
                    PackageRecipe::create([
                        'package_id' => $id,
                        'product_id' => $recipe['product_id'],
                        'quantity' => $recipe['quantity'],
                    ]);
                }
            }, 10);

            return response()->json(['success' => true]);

        } catch (ValidationException $e) {
            return response()->json([
                'status' => 422,
                'msg' => 'error',
                'errors' => $e->errors(),
            ], 422);
        }
    }

    //-------------- Delete Package Recipe  ---------------\\

    public function destroy(Request $request, $id)
    {
        $this->authorizeForUser($request->user('api'), 'delete', Product::class);

        try {
            PackageRecipe::where('package_id', $id)
                ->where('deleted_at', null)
                ->update(['deleted_at' => \Carbon\Carbon::now()]);

            return response()->json(['success' => true]);
        } catch (\Exception $e) {
            return response()->json([
                'status' => false,
                'msg' => 'error',
            ], 500);
        }
    }
}
