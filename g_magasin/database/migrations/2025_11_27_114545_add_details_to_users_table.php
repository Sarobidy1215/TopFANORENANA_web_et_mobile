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
            // AJOUT des champs du diagramme de classe
            $table->string('first_name')->after('name')->nullable();
            $table->string('address')->after('first_name')->nullable();
            $table->string('phone_number')->after('address')->nullable();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            // SUPPRESSION des champs
            $table->dropColumn('first_name');
            $table->dropColumn('address');
            $table->dropColumn('phone_number');
        });
    }
};