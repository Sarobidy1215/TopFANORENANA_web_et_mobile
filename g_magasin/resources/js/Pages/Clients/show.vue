<script setup>
const props = defineProps({ client: Object });
</script>

<template>
<div class="p-6">
    <h1 class="text-2xl font-bold mb-4">{{ client.name }}</h1>
    <p><strong>Email :</strong> {{ client.email }}</p>
    <p><strong>Téléphone :</strong> {{ client.phone }}</p>

    <Link href="/clients" class="text-blue-600 mt-4 block">⬅ Retour à la liste</Link>
</div>
</template>
