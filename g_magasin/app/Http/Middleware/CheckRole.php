// app/Http/Middleware/CheckRole.php - UTILISANT LA LOGIQUE SIMPLIFIÉE

<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class CheckRole // <-- NOTEZ LE CHANGEMENT DE NOM DE CLASSE
{
    /**
     * Gère la requête entrante.
     * @param  string $roleName Le nom du rôle requis (ex: 'magasinier' ou 'client')
     */
    public function handle(Request $request, Closure $next, string $roleName): Response
    {
        // ... (La logique est la même)
        if (!auth()->check() || !auth()->user()->role || auth()->user()->role->name !== $roleName) {
             abort(403, 'Accès non autorisé. Vous n\'êtes pas un ' . $roleName . '.');
        }

        return $next($request);
    }
}