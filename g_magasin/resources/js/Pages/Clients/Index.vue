<script setup>
import { Link, usePage } from '@inertiajs/vue3';
const props = defineProps({ clients: Array });
const { flash } = usePage().props;
</script>

<template>
<div class="p-6">
    <div v-if="flash.success" class="bg-green-500 text-white p-2 rounded mb-4">
        {{ flash.success }}
    </div>

    <h1 class="text-2xl font-bold mb-4">Liste des clients</h1>

    <Link href="/clients/create" class="bg-blue-600 text-white px-4 py-2 rounded mb-4 inline-block">
        Ajouter un client
    </Link>

    <table class="mt-6 w-full border-collapse border border-gray-300">
        <thead class="bg-gray-100">
            <tr>
                <th class="text-left p-2 border">Nom</th>
                <th class="text-left p-2 border">Email</th>
                <th class="text-left p-2 border">Téléphone</th>
                <th class="text-left p-2 border">Actions</th>
            </tr>
        </thead>
        <tbody>
            <tr v-for="client in clients" :key="client.id" class="border-t">
                <td class="p-2 border">{{ client.name }}</td>
                <td class="p-2 border">{{ client.email }}</td>
                <td class="p-2 border">{{ client.phone }}</td>
                <td class="p-2 border flex gap-2">
                    <Link :href="`/clients/${client.id}/edit`" class="text-blue-600 underline">Modifier</Link>
                    <Link :href="`/clients/${client.id}`" class="text-green-600 underline">Voir</Link>
                    <button
                        @click="if(confirm('Voulez-vous vraiment supprimer ce client ?')) $inertia.delete(`/clients/${client.id}`)"
                        class="text-red-600 underline"
                    >
                        Supprimer
                    </button>
                </td>
            </tr>
        </tbody>
    </table>
</div>
</template>
