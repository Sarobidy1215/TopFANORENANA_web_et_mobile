<?php

namespace App\Models;

use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    use HasApiTokens, Notifiable;

    protected $fillable = [
        'name',
        'email',
        'password',
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    public function commandes()
    {
        return $this->hasMany(Commande::class);
    }
    public function role()
    {
        return $this->belongsTo(Role::class, 'role_id');
    }
    
    public function hasRole(string $roleName): bool
    {
        return $this->role && $this->role->name === $roleName;
}


}
