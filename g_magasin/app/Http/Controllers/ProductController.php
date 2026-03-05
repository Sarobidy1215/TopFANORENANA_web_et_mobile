<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class ProductController extends Controller
{
    /**
     * Affiche la liste des produits pour le Magasinier (Gestion).
     * NE PAS TOUCHER : Lié à ton design d'administration.
     */
    public function index()
    {
        return Inertia::render('Products/Index', [
            'products' => Product::latest()->get(),
        ]);
    }

    /**
     * Affiche la vitrine publique pour les clients (Web) ET l'API (Mobile).
     */
    public function publicIndex(Request $request)
    {
        $products = Product::all()->map(function ($product) {
            // On prépare l'URL de l'image pour qu'elle soit visible sur le téléphone
            $product->image_url = $product->image 
                ? asset('storage/' . $product->image) 
                : 'https://placehold.co/400';
            return $product;
        });

        // DETECTION : Si c'est l'application mobile qui demande (via /api/...)
        if ($request->is('api/*') || $request->wantsJson()) {
            return response()->json(['products' => $products]);
        }

        // SINON : C'est ton site Web classique.
        // CORRECTION : On pointe vers 'Welcome' car ton fichier est Pages/Welcome.vue
        return Inertia::render('Welcome', [
            'products' => $products
        ]);
    }

    public function create()
    {
        return redirect()->route('products.index');
    }

    /**
     * Enregistre un nouveau produit avec gestion d'image.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'price' => 'required|numeric|min:0',
            'quantity' => 'required|integer|min:0',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,webp|max:2048',
        ]);

        $imagePath = null;
        if ($request->hasFile('image')) {
            $imagePath = $request->file('image')->store('products', 'public');
        }

        Product::create([
            'name' => $validated['name'],
            'description' => $validated['description'] ?? null,
            'price' => $validated['price'],
            'quantity' => $validated['quantity'],
            'image' => $imagePath,
            'user_id' => auth()->id(),
        ]);

        return redirect()->back()->with('success', 'Produit ajouté avec succès !');
    }

    /**
     * Met à jour un produit.
     */
    public function update(Request $request, Product $product)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'price' => 'required|numeric|min:0',
            'quantity' => 'required|integer|min:0',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,webp|max:2048',
        ]);

        if ($request->hasFile('image')) {
            if ($product->image) {
                Storage::disk('public')->delete($product->image);
            }
            $validated['image'] = $request->file('image')->store('products', 'public');
        }

        $product->update($validated);

        return redirect()->back()->with('success', 'Produit mis à jour !');
    }

    /**
     * Supprime un produit et son image.
     */
    public function destroy(Product $product)
    {
        if ($product->image) {
            Storage::disk('public')->delete($product->image);
        }
        
        $product->delete();

        return redirect()->back()->with('success', 'Produit supprimé.');
    }
    public function updateStock(Request $request, Product $product)
{
    // On ajoute ou soustrait la quantité (ex: +1 ou -1)
    $product->increment('quantity', $request->quantity);
    
    return back(); // Renvoie vers la page de stock avec les données à jour
}
// Dans App\Http\Controllers\ProductController.php

public function apiStockIndex()
{
    // On récupère les produits
    $products = \App\Models\Product::all()->map(function($p) {
        return [
            'id' => $p->id,
            'name' => $p->name,
            'price' => $p->price,
            'quantity' => $p->quantity,
            // Important : URL complète pour l'image sur mobile
            'image_url' => $p->image_path ? asset('storage/' . $p->image_path) : 'https://via.placeholder.com/150'
        ];
    });

    return response()->json($products); // On renvoie du JSON pur
}

public function apiUpdateStock(Request $request, \App\Models\Product $product)
{
    // Ajustement de la quantité
    $product->increment('quantity', $request->change);
    
    return response()->json(['message' => 'Stock mis à jour', 'new_quantity' => $product->quantity]);
}
}