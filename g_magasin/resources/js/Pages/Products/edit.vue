<script setup>
import { Link, useForm } from '@inertiajs/vue3';

const props = defineProps({
  product: Object
});

const form = useForm({
  name: props.product.name,
  description: props.product.description,
  price: props.product.price,
  quantity: props.product.quantity,
});
</script>

<template>
  <div class="p-6">

    <h1 class="text-2xl font-bold mb-4">Modifier le produit</h1>

    <form @submit.prevent="form.put(`/products/${props.product.id}`)">

      <div class="mb-4">
        <label class="block font-medium">Nom</label>
        <input v-model="form.name" class="border p-2 w-full rounded" />
      </div>

      <div class="mb-4">
        <label class="block font-medium">Description</label>
        <textarea v-model="form.description" class="border p-2 w-full rounded"></textarea>
      </div>

      <div class="mb-4">
        <label class="block font-medium">Prix</label>
        <input v-model="form.price" type="number" class="border p-2 w-full rounded" />
      </div>

      <div class="mb-4">
        <label class="block font-medium">Quantité</label>
        <input v-model="form.quantity" type="number" class="border p-2 w-full rounded" />
      </div>

      <button
        type="submit"
        class="bg-blue-600 text-white px-4 py-2 rounded"
        :disabled="form.processing"
      >
        Mettre à jour
      </button>

      <Link href="/products" class="ml-4 text-gray-600 underline">Annuler</Link>

    </form>

  </div>
</template>
