<script setup>
import { Link, Head } from '@inertiajs/vue3';
const props = defineProps({
    orders: Array
});
</script>

<template>
  <div class="p-6">
    <Head title="Commandes" />

    <h1 class="text-2xl font-bold mb-4">Liste des Commandes</h1>

    <Link
      href="/orders/create"
      class="bg-blue-600 text-white px-4 py-2 rounded"
    >
      Ajouter une commande
    </Link>

    <table class="mt-6 w-full border">
      <thead class="bg-gray-100">
        <tr>
          <th class="p-2 text-left">Client</th>
          <th class="p-2 text-left">Magasinier</th>
          <th class="p-2 text-left">Total</th>
          <th class="p-2 text-left">Statut</th>
          <th class="p-2 text-center">Actions</th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="order in orders" :key="order.id" class="border-t">
          <td class="p-2">{{ order.client.name }}</td>
          <td class="p-2">{{ order.user.name }}</td>
          <td class="p-2">{{ order.total }} Ar</td>
          <td class="p-2">{{ order.status }}</td>
          <td class="p-2 text-center">
            <Link :href="`/orders/${order.id}/edit`" class="text-blue-600 underline mr-2">
              Modifier
            </Link>
            <Link :href="`/orders/${order.id}`" class="text-green-600 underline">
              Voir
            </Link>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
