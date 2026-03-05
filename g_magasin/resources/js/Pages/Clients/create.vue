<script setup>
import { useForm } from '@inertiajs/vue3';
const form = useForm({ name: '', email: '', phone: '' });
</script>

<template>
<div class="p-6">
    <h1 class="text-2xl font-bold mb-4">Ajouter un client</h1>

    <form @submit.prevent="form.post('/clients')">
        <input v-model="form.name" placeholder="Nom" class="border p-2 w-full mb-2" />
        <input v-model="form.email" placeholder="Email" type="email" class="border p-2 w-full mb-2" />
        <input v-model="form.phone" placeholder="Téléphone" class="border p-2 w-full mb-2" />

        <button class="bg-green-600 text-white px-4 py-2 rounded" type="submit">
            Enregistrer
        </button>
    </form>
</div>
</template>
