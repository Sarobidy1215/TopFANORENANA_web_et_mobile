<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\LoginRequest;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;
use Illuminate\Support\Facades\Auth;

class AuthenticatedSessionController extends Controller
{
    /**
     * Affiche le formulaire de login
     */
    public function create(): Response
    {
        return Inertia::render('Auth/Login'); // Assure-toi que cette page existe dans resources/js/Pages/Auth/Login.vue
    }

    /**
     * Traite la connexion
     */
    public function store(LoginRequest $request): RedirectResponse
    {
        $request->authenticate(); // Vérifie email/password

        $request->session()->regenerate();

        $user = auth()->user();

        switch ($user->role_id) {
            case 1: // magasinier
                return redirect()->route('dashboard');
            case 3: // client
                return redirect()->route('orders.my');
            default:
                return redirect('/'); // fallback
        }
        

        // Sécurité : fallback
        return redirect('/');
    }

    /**
     * Déconnexion
     */
    public function destroy(): RedirectResponse
    {
        Auth::logout();

        request()->session()->invalidate();
        request()->session()->regenerateToken();

        return redirect('/login');
    }
}
