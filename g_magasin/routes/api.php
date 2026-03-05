<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\Api\Auth\ApiLoginController;
use App\Http\Controllers\Api\Auth\ApiRegisterController;
use App\Models\Commande;


// --- ROUTES PUBLIQUES ---
Route::get('/products', [ProductController::class, 'publicIndex']);
Route::post('/login', [ApiLoginController::class, 'login']);
Route::post('/register', [ApiRegisterController::class, 'register']);

// --- ROUTES PROTÉGÉES (Nécessitent un Token) ---
Route::middleware('auth:sanctum')->group(function () {
    
    Route::get('/user', function (Request $request) {
        return $request->user();
    });

    // Récupère les commandes de l'utilisateur connecté uniquement
    Route::get('/user/orders', function (Request $request) {
        return Commande::with('lignes.product')
            ->where('user_id', $request->user()->id)
            ->orderBy('created_at', 'desc')
            ->get();
    });
 

// Route pour que le magasinier récupère la liste des produits en JSON
Route::middleware('auth:sanctum')->group(function () {
    
    // Récupérer tous les produits pour l'inventaire mobile
    Route::get('/magasinier/stocks', [ProductController::class, 'apiStockIndex']);
    
    // Mettre à jour le stock depuis le téléphone
    Route::patch('/magasinier/products/{product}/update-stock', [ProductController::class, 'apiUpdateStock']);
});
});