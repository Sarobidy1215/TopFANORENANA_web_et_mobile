<?php

namespace App\Http\Controllers;

use App\Models\Commande;
use App\Models\CommandeLigne;
use App\Models\Product;
use App\Models\User;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Illuminate\Http\Request;

class OrderController extends Controller
{
    /**
     * Liste des commandes
     * - Magasinier : toutes
     * - Client : seulement les siennes
     */
    public function index()
    {
        return Inertia::render('Orders/Index', [
            'commandes' => Commande::with(['client', 'lignes.product'])->latest()->get(),
            'clients' => User::where('role_id', 3)->get(),
            'products' => Product::all(),
        ]);
    }
    

    public function storeManual(Request $request)
    {
        $validated = $request->validate([
            'client_id' => 'required|exists:users,id',
            'produits' => 'required|array|min:1',
            'produits.*.product_id' => 'required|exists:products,id',
            'produits.*.quantite' => 'required|integer|min:1',
        ]);

        DB::transaction(function () use ($validated) {

            $commande = Commande::create([
                'client_id' => $validated['client_id'],
                'status' => 'en_attente',
                'montant_ht' => 0,
                'tva' => 0,
                'montant_ttc' => 0,
            ]);

            $totalHT = 0;

            foreach ($validated['produits'] as $ligne) {
                $product = Product::findOrFail($ligne['product_id']);

                $prixTotal = $product->price * $ligne['quantite'];

                CommandeLigne::create([
                    'commande_id' => $commande->id,
                    'product_id' => $product->id,
                    'quantite' => $ligne['quantite'],
                    'prix_unitaire' => $product->price,
                    'prix_total' => $prixTotal,
                ]);

                $totalHT += $prixTotal;
            }

            $tva = $totalHT * 0.2;

            $commande->update([
                'montant_ht' => $totalHT,
                'tva' => $tva,
                'montant_ttc' => $totalHT + $tva,
            ]);
        });

        return redirect()->back()->with('success', 'Commande ajoutée avec succès');
    }

}
