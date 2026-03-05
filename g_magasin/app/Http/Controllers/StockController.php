<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Product;
use App\Models\StockMovement;

class StockController extends Controller
{
    public function index()
    {
        $products = Product::all();
        $stockMovements = StockMovement::latest()->take(50)->get(); // optionnel

        return Inertia::render('Stocks/Index', [
            'products' => $products,
            'stockMovements' => $stockMovements,
        ]);
    }

    public function update(Request $request)
    {
        $request->validate([
            'product_id' => 'required|exists:products,id',
            'type' => 'required|in:entree,sortie',
            'quantity' => 'required|numeric|min:1',
            'reference' => 'nullable|string|max:255',
        ]);

        $product = Product::findOrFail($request->product_id);

        // Calculer nouvelle quantité
        if ($request->type === 'entree') {
            $product->stock_quantity += $request->quantity;
        } else {
            $product->stock_quantity -= $request->quantity;
            if ($product->stock_quantity < 0) $product->stock_quantity = 0;
        }

        $product->save();

        // Enregistrer dans les mouvements de stock
        StockMovement::create([
            'product_id' => $product->id,
            'type' => $request->type,
            'quantity' => $request->quantity,
            'reference' => $request->reference,
        ]);

        return redirect()->back()->with('success', 'Stock mis à jour !');
    }
}
