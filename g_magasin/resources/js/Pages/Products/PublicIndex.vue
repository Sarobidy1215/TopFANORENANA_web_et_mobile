<script setup>
  defineProps({
    products: Array
  })
  </script>
  
  <template>
    <div class="max-w-7xl mx-auto p-6">
      <h1 class="text-3xl font-bold mb-2">
        Matériels de quincaillerie
      </h1>
      <p class="text-gray-600 mb-6">
        Tout pour vos travaux et constructions
      </p>
  
      <div v-if="products.length === 0" class="text-center text-gray-500">
        Aucun produit disponible pour le moment.
      </div>
  
      <div
        class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4"
      >
        <div
          v-for="product in products"
          :key="product.id"
          class="border rounded-lg p-4 shadow hover:shadow-lg transition bg-white"
        >
          <!-- Image -->
          <div class="h-36 bg-gray-100 flex items-center justify-center rounded mb-3">
            <img
              v-if="product.image"
              :src="`/storage/${product.image}`"
              class="h-full object-contain"
            />
            <img
              v-else
              src="/images/default-product.png"
              class="h-full object-contain opacity-60"
            />
          </div>
  
          <!-- Nom -->
          <h2 class="font-semibold text-lg truncate">
            {{ product.name }}
          </h2>
  
          <!-- Prix -->
          <p class="text-xl font-bold text-red-600 mt-1">
            {{ product.price }} Ar
          </p>
  
          <!-- Stock -->
          <span
            v-if="product.quantity > 0"
            class="inline-block mt-2 text-sm bg-green-100 text-green-700 px-2 py-1 rounded"
          >
            En stock
          </span>
  
          <span
            v-else
            class="inline-block mt-2 text-sm bg-red-100 text-red-700 px-2 py-1 rounded"
          >
            Rupture
          </span>
  
          <!-- Bouton -->
          <button
            class="w-full mt-3 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded text-sm"
          >
            Commander
          </button>
        </div>
      </div>
    </div>
  </template>
  