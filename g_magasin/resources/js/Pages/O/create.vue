<script setup>
import { Head, useForm } from '@inertiajs/vue3';
const props = defineProps({
    clients: Array
});

const form = useForm({
    client_id: '',
    total: 0,
    status: 'pending'
});

function submit() {
    form.post('/orders');
}
</script>

<template>
  <div class="p-6">
    <Head title="Ajouter Commande" />

    <h1 class="text-2xl font-bold mb-4">Créer une commande</h1>

    <form @submit.prevent="submit" class="space-y-4">
      <div>
        <label class="block mb-1">Client</label>
        <select v-model="form.client_id" class="border p-2 w-full">
          <option value="">Sélectionner un client</option>
          <option v-for="client in clients" :key="client.id" :value="client.id">
            {{ client.name }}
          </option>
        </select>
      </div>

      <div>
        <label class="block mb-1">Total (Ar)</label>
        <input type="number" v-model="form.total" class="border p-2 w-full" />
      </div>

      <div>
        <label class="block mb-1">Statut</label>
        <select v-model="form.status" class="border p-2 w-full">
          <option value="pending">En attente</option>
          <option value="paid">Payé</option>
          <option value="delivered">Livrée</option>
        </select>
      </div>

      <button type="submit" class="bg-blue-600 text-white px-4 py-2 rounded">
        Créer la commande
      </button>
    </form>
  </div>
</template>
