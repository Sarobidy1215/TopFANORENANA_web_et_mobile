<script setup>
    import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout.vue'
    import { Head, router, usePage } from '@inertiajs/vue3'
    import { ref } from 'vue'
    
    // Données Inertia
    const page = usePage()
    const products = page.props.products || []
    const stockMovements = page.props.stockMovements || []
    
    // Modal
    const showModal = ref(false)
    const modalForm = ref({
        product_id: '',
        type: 'entree', // entree ou sortie
        quantity: 1,
        reference: ''
    })
    
    // Utils
    const formatPrice = (price) => new Intl.NumberFormat('fr-FR').format(price)
    const getImageUrl = (product) => {
        if (!product) return 'https://placehold.co/80x80?text=Image'
        if (product.image_url) return product.image_url
        if (product.image?.startsWith('http')) return product.image
        return `/storage/${product.image?.replace('public/', '')}`
    }
    const stockBadgeClass = (qty) => {
        if (qty <= 0) return 'bg-red-100 text-red-800 border-red-200'
        if (qty <= 5) return 'bg-yellow-100 text-yellow-800 border-yellow-200'
        return 'bg-green-100 text-green-800 border-green-200'
    }
    
    // Actions
    const openModal = (productId = '') => {
        showModal.value = true
        modalForm.value.product_id = productId
        modalForm.value.quantity = 1
        modalForm.value.type = 'entree'
        modalForm.value.reference = ''
    }
    
    const submitStock = () => {
        router.post(route('stock.update'), modalForm.value, {
            onSuccess: () => {
                showModal.value = false
                modalForm.value = { product_id: '', type: 'entree', quantity: 1, reference: '' }
            }
        })
    }
    </script>
    
    <template>
    <AuthenticatedLayout>
        <Head title="Gestion du stock" />
    
        <div class="flex justify-between items-center mb-6 bg-white p-5 rounded-xl shadow">
            <div>
                <h1 class="text-2xl font-bold text-gray-800">Gestion du stock</h1>
                <p class="text-sm text-gray-500">Suivi et mise à jour du stock des produits</p>
            </div>
            <button
                @click="openModal()"
                class="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
            >
                <span class="text-lg">＋</span>
                Ajouter / Modifier stock
            </button>
        </div>
    
        <!-- Table produits -->
        <div class="overflow-x-auto bg-white rounded-xl shadow">
            <table class="w-full text-sm">
                <thead class="bg-gray-100">
                    <tr>
                        <th class="p-3 text-left">Produit</th>
                        <th class="p-3 text-left">Prix</th>
                        <th class="p-3 text-left">Stock</th>
                        <th class="p-3 text-left">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="product in products" :key="product.id" class="border-t hover:bg-gray-50 transition">
                        <td class="p-3 flex items-center gap-3">
                            <img :src="getImageUrl(product)" class="w-12 h-12 object-cover rounded border"/>
                            <span class="font-medium">{{ product.name }}</span>
                        </td>
                        <td class="p-3 font-semibold">{{ formatPrice(product.price) }} Ar</td>
                        <td class="p-3">
                            <span class="px-3 py-1 text-xs font-semibold rounded-full border"
                                  :class="stockBadgeClass(product.stock_quantity)">
                                {{ product.stock_quantity }}
                            </span>
                        </td>
                        <td class="p-3">
                            <button @click="openModal(product.id)"
                                    class="px-3 py-1 bg-indigo-600 text-white text-xs rounded hover:bg-indigo-700 transition">
                                Entrée / Sortie
                            </button>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    
        <!-- Modal stock -->
        <div v-if="showModal" class="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div class="bg-white rounded-xl w-full max-w-md p-6">
                <h2 class="text-xl font-bold mb-4">Mettre à jour le stock</h2>
    
                <div class="mb-3">
                    <label class="block text-sm font-medium mb-1">Produit</label>
                    <select v-model="modalForm.product_id" class="w-full border rounded px-3 py-2">
                        <option value="">-- Choisir un produit --</option>
                        <option v-for="p in products" :key="p.id" :value="p.id">{{ p.name }}</option>
                    </select>
                </div>
    
                <div class="mb-3">
                    <label class="block text-sm font-medium mb-1">Type</label>
                    <select v-model="modalForm.type" class="w-full border rounded px-3 py-2">
                        <option value="entree">Entrée</option>
                        <option value="sortie">Sortie</option>
                    </select>
                </div>
    
                <div class="mb-3">
                    <label class="block text-sm font-medium mb-1">Quantité</label>
                    <input type="number" min="1" v-model="modalForm.quantity" class="w-full border rounded px-3 py-2"/>
                </div>
    
                <div class="mb-3">
                    <label class="block text-sm font-medium mb-1">Référence</label>
                    <input type="text" v-model="modalForm.reference" placeholder="Commande, achat, etc." class="w-full border rounded px-3 py-2"/>
                </div>
    
                <div class="flex justify-end gap-3 mt-4">
                    <button @click="showModal = false" class="px-4 py-2 border rounded">Annuler</button>
                    <button @click="submitStock" class="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition">Enregistrer</button>
                </div>
            </div>
        </div>
    
    </AuthenticatedLayout>
    </template>
    