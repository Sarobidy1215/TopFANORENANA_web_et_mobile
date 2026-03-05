<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            // AJOUT DE LA COLONNE role_id
            $table->foreignId('role_id')
                  ->nullable()
                  ->after('id')
                  ->constrained()
                  ->onDelete('set null');
        });
    }

    /**
     * Reverse the migrations (annuler les changements).
     */
    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            // SUPPRESSION DU LIEN et de la colonne
            $table->dropForeign(['role_id']);
            $table->dropColumn('role_id');
        });
    }
};