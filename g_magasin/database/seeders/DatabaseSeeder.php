<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use App\Models\Product; // Vérifie le nom de ton modèle (Produit ou Product)
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // 1. Création du compte Magasinier
        $magasinier = User::updateOrCreate(
            ['email' => 'admin@magasin.com'], // Ton email de connexion
            [
                'name' => 'Admin Magasinier',
                'password' => Hash::make('password'), // Ton mot de passe
                'role' => 'magasinier', // Vérifie si tu as bien une colonne 'role'
            ]
        );

        // 2. Création de quelques produits de test pour la vitrine
        // On vérifie si la table produits existe pour éviter les erreurs
        if (class_exists('App\Models\Product')) {
            \App\Models\Product::create([
                'nom' => 'Produit Test 1',
                'description' => 'Ceci est un produit généré automatiquement.',
                'prix' => 15000,
                'quantite' => 10,
                'image' => 'default.jpg'
            ]);

            \App\Models\Product::create([
                'nom' => 'Produit Test 2',
                'description' => 'Un deuxième article pour remplir la vitrine.',
                'prix' => 25000,
                'quantite' => 5,
                'image' => 'default.jpg'
            ]);
        }
    }
}