<script setup>
import { useForm } from '@inertiajs/vue3';
const props = defineProps({ client: Object });
const form = useForm({ name: props.client.name, email: props.client.email, phone: props.client.phone });
</script>

<template>
<div class="p-6">
    <h1 class="text-2xl font-bold mb-4">Modifier le client</h1>

    <form @submit.prevent="form.put(`/clients/${props.client.id}`)">
        <input v-model="form.name" class="border p-2 w-full mb-2" />
        <input v-model="form.email" type="email" class="border p-2 w-full mb-2" />
        <input v-model="form.phone" class="border p-2 w-full mb-2" />

        <button class="bg-blue-600 text-white px-4 py-2 rounded">Mettre à jour</button>
    </form>
</div>
</template>
