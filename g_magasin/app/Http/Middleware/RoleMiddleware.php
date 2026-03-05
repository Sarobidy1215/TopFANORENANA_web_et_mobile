<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class RoleMiddleware
{
    /**
     * Handle an incoming request.
     */
    public function handle(Request $request, Closure $next, ...$roles)
    {
        // 1. Vérifier si l'utilisateur est connecté
        if (!Auth::check()) {
            abort(403, 'Utilisateur non authentifié.');
        }

        $user = Auth::user();

        // 2. Vérifier si l'utilisateur a un rôle
        if (!$user->role) {
            abort(403, 'Aucun rôle attribué à cet utilisateur.');
        }

        // 3. Vérifier si le rôle est autorisé
        if (!in_array($user->role->name, $roles)) {
            abort(403, 'Accès refusé pour ce rôle.');
        }

        return $next($request);
    }
}
