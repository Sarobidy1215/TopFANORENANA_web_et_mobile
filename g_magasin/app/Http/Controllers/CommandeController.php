<?php

namespace App\Http\Controllers;

use App\Models\Commande;
use App\Models\CommandeLigne;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class CommandeController extends Controller
{
    // DASHBOARD (redirige selon rôle)
    public function dashboard()
    {
        $user = auth()->user();
    
        if ($user->hasRole('magasinier') || $user->hasRole('admin')) {
            return redirect()->route('orders.index');
        }
    
        return redirect()->route('orders.my');
    }
    

    // CLIENT : créer commande
    public function store(Request $request)
    {
        $request->validate([
            'lignes' => 'required|array|min:1',
            'lignes.*.product_id' => 'required|exists:products,id',
            'lignes.*.quantity' => 'required|integer|min:1',
            'lignes.*.unit_price' => 'required|numeric|min:0',
        ]);

        DB::transaction(function () use ($request) {
            $commande = Commande::create([
                'user_id' => auth()->id(),
                'status' => 'en_attente',
                'total' => 0
            ]);

            $total = 0;

            foreach ($request->lignes as $ligne) {
                $product = Product::findOrFail($ligne['product_id']);

                if ($product->quantity < $ligne['quantity']) {
                    abort(400, 'Stock insuffisant');
                }

                CommandeLigne::create([
                    'commande_id' => $commande->id,
                    'product_id' => $product->id,
                    'quantity' => $ligne['quantity'],
                    'unit_price' => $ligne['unit_price']
                ]);

                $product->decrement('quantity', $ligne['quantity']);

                $total += $ligne['quantity'] * $ligne['unit_price'];

            }

            $commande->update(['total' => $total]);
        });

        return redirect()->route('orders.my');
    }

    // CLIENT : voir ses commandes
    public function myOrders()
    {
        $orders = Commande::with(['lignes.product'])
            ->where('user_id', auth()->id())
            ->latest()
            ->get();
    
        return Inertia::render('Orders/MyOrders', [
            'commandes' => $orders
        ]);
    }
    
    
    

    // MAGASINIER : voir toutes les commandes
    public function index()
    {
        $commandes = Commande::with(['client', 'lignes.product'])
            ->latest()
            ->get();

        return Inertia::render('Orders/AdminIndex', [
            'commandes' => $commandes
        ]);
    }

    // MAGASINIER : changer statut
    public function update(Request $request, Commande $commande)
    {
        $request->validate([
            'status' => 'required'
        ]);

        $commande->update([
            'status' => $request->status
        ]);

        return back();
    }
}
