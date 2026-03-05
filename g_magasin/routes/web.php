<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\ClientController;
use App\Http\Controllers\CommandeController;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\StockController;
use Inertia\Inertia;


/*
|--------------------------------------------------------------------------
| VITRINE PUBLIQUE
|--------------------------------------------------------------------------
*/
Route::get('/', [ProductController::class, 'publicIndex'])->name('home');
Route::get('/products-list', [ProductController::class, 'publicIndex'])->name('products.public');

/*
|--------------------------------------------------------------------------
| DASHBOARD (UTILISATEURS CONNECTÉS)
|--------------------------------------------------------------------------
*/
Route::middleware(['auth', 'role:magasinier'])->group(function () {
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');
});

/*
|--------------------------------------------------------------------------
| PROFIL
|--------------------------------------------------------------------------
*/
Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

/*
|--------------------------------------------------------------------------
| PRODUITS – MAGASINIER
|--------------------------------------------------------------------------
*/
Route::middleware(['auth', 'role:magasinier'])->group(function () {
    Route::resource('products', ProductController::class)
        ->except(['show']);
});

/*
|--------------------------------------------------------------------------
| CLIENTS – ADMIN / MAGASINIER
|--------------------------------------------------------------------------
*/
Route::middleware(['auth', 'role:admin|magasinier'])->group(function () {
    Route::resource('clients', ClientController::class);
});

/*
|--------------------------------------------------------------------------
| COMMANDES – CLIENT
|--------------------------------------------------------------------------
*/
Route::middleware(['auth', 'role:client'])->group(function () {
    Route::post('/orders', [CommandeController::class, 'store'])
        ->name('orders.store');

    Route::get('/my-orders', [CommandeController::class, 'myOrders'])
        ->name('orders.my');
});


/*
|--------------------------------------------------------------------------
| COMMANDES – ADMIN / MAGASINIER
|--------------------------------------------------------------------------
*/

Route::middleware(['auth'])->group(function () {
    Route::get('/orders', [OrderController::class, 'index'])
        ->name('orders.index');
});
Route::middleware(['auth', 'role:magasinier'])->group(function () {
    Route::post('/orders/manual', [OrderController::class, 'storeManual'])
        ->name('orders.manual.store');
});
Route::patch('/orders/{commande}/status', [CommandeController::class, 'update'])
    ->name('orders.update');

   

Route::middleware(['auth'])->group(function () {
    Route::get('/stocks', [StockController::class, 'index'])->name('stocks.index');
    Route::post('/stocks/update', [StockController::class, 'update'])->name('stock.update');
});


Route::middleware(['auth'])->group(function () {
    // La page principale du magasinier
    Route::get('/stocks', [ProductController::class, 'stockIndex'])->name('stocks');

    // Route spécifique pour l'ajustement rapide (+/-)
    Route::patch('/products/{product}/update-stock', [ProductController::class, 'updateStock'])
         ->name('products.updateStock');
});




require __DIR__.'/auth.php';