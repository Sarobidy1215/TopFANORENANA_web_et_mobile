<script setup>
    import { Head, router } from '@inertiajs/vue3';
import { computed, ref } from 'vue';
    
    // Récupération des données depuis Laravel/Inertia
    const props = defineProps({
        products: Array
    });
    
    // État pour la recherche et le filtre
    const searchQuery = ref('');
    const showStockModal = ref(false);
    const selectedProduct = ref(null);
    
    // Formulaire de mise à jour rapide du stock
    const stockForm = ref({
        product_id: null,
        type: 'entree',
        quantity: 1
    });
    
    // Filtrer la liste en temps réel
    const filteredProducts = computed(() => {
        return props.products.filter(p => 
            p.name.toLowerCase().includes(searchQuery.value.toLowerCase())
        );
    });
    
    // Ouvrir la mise à jour du stock
    const openQuickStock = (product) => {
        selectedProduct.value = product;
        stockForm.value.product_id = product.id;
        stockForm.value.quantity = 1;
        showStockModal.value = true;
    };
    
    const submitQuickStock = () => {
        router.post(route('stock.update'), stockForm.value, {
            onSuccess: () => {
                showStockModal.value = false;
            }
        });
    };
    
    </script>
    
    <template>
        <div class="min-h-screen bg-gray-100 pb-20">
            <Head title="Stock Mobile" />
    
            <div class="bg-indigo-700 p-4 sticky top-0 z-10 shadow-md">
                <h1 class="text-white text-lg font-bold">Magasinier : Inventaire</h1>
                <div class="mt-2">
                    <input 
                        v-model="searchQuery"
                        type="text" 
                        placeholder="Scanner ou chercher un produit..." 
                        class="w-full rounded-lg border-none focus:ring-2 focus:ring-indigo-300"
                    />
                </div>
            </div>
    
            <div class="p-4 space-y-3">
                <div v-for="product in filteredProducts" :key="product.id" 
                     class="bg-white rounded-xl shadow-sm p-3 flex items-center border border-gray-200">
                    
                    <div class="w-16 h-16 rounded-lg overflow-hidden bg-gray-50 border flex-shrink-0">
                        <img :src="product.image_url" class="w-full h-full object-cover" />
                    </div>
    
                    <div class="ml-4 flex-1">
                        <h3 class="font-bold text-gray-800 leading-tight">{{ product.name }}</h3>
                        <p class="text-xs text-gray-500 uppercase tracking-wider">{{ product.price }} MAD</p>
                        <div class="mt-1 flex items-center">
                            <span class="text-sm font-semibold mr-2">Stock :</span>
                            <span :class="product.quantity <= 5 ? 'text-red-600' : 'text-green-600'" class="font-bold">
                                {{ product.quantity }}
                            </span>
                        </div>
                    </div>
    
                    <button @click="openQuickStock(product)" 
                            class="bg-indigo-50 p-3 rounded-full text-indigo-600 active:bg-indigo-200 transition">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
                        </svg>
                    </button>
                </div>
            </div>
    
            <div v-if="showStockModal" class="fixed inset-0 bg-black/60 z-50 flex items-end">
                <div class="bg-white w-full rounded-t-3xl p-6 animate-slide-up">
                    <div class="flex justify-between items-center mb-4">
                        <h2 class="text-xl font-bold">{{ selectedProduct?.name }}</h2>
                        <button @click="showStockModal = false" class="text-gray-400">✕</button>
                    </div>
    
                    <div class="space-y-6 text-center">
                        <div class="flex bg-gray-100 rounded-xl p-1">
                            <button 
                                @click="stockForm.type = 'entree'"
                                :class="stockForm.type === 'entree' ? 'bg-white shadow text-indigo-600' : 'text-gray-500'"
                                class="flex-1 py-2 rounded-lg font-bold transition">ENTRÉE</button>
                            <button 
                                @click="stockForm.type = 'sortie'"
                                :class="stockForm.type === 'sortie' ? 'bg-white shadow text-red-600' : 'text-gray-500'"
                                class="flex-1 py-2 rounded-lg font-bold transition">SORTIE</button>
                        </div>
    
                        <div class="flex items-center justify-center gap-8">
                            <button @click="stockForm.quantity > 1 ? stockForm.quantity-- : null" 
                                    class="w-12 h-12 rounded-full border-2 border-gray-200 text-2xl">-</button>
                            <span class="text-4xl font-black">{{ stockForm.quantity }}</span>
                            <button @click="stockForm.quantity++" 
                                    class="w-12 h-12 rounded-full border-2 border-indigo-600 text-indigo-600 text-2xl">+</button>
                        </div>
    
                        <button @click="submitQuickStock" 
                                class="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold text-lg shadow-lg">
                            Confirmer le mouvement
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </template>
    
    <style scoped>
    .animate-slide-up {
        animation: slideUp 0.3s ease-out;
    }
    @keyframes slideUp {
        from { transform: translateY(100%); }
        to { transform: translateY(0); }
    }
    </style>