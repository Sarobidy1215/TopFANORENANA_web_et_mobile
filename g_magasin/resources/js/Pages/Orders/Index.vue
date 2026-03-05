<script setup>
    import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout.vue'
    import { Head, router, usePage } from '@inertiajs/vue3'
    import { ref } from 'vue'
    
    // ===== STATUT =====
    const statusLabel = (status) => {
        switch (status) {
            case 'en_attente': return 'En attente'
            case 'en_cours': return 'En cours'
            case 'livree': return 'Livrée'
            case 'annulee': return 'Annulée'
            default: return status
        }
    }
    
    const statusClass = (status) => {
        switch (status) {
            case 'en_attente':
                return 'bg-yellow-100 text-yellow-800 border-yellow-200'
            case 'en_cours':
                return 'bg-blue-100 text-blue-800 border-blue-200'
            case 'livree':
                return 'bg-green-100 text-green-800 border-green-200'
            case 'annulee':
                return 'bg-red-100 text-red-800 border-red-200'
            default:
                return 'bg-gray-100 text-gray-800'
        }
    }
    
    // ===== DONNÉES =====
    const page = usePage()
    const commandes = page.props.commandes || []
    const clients = page.props.clients || []
    const produits = page.props.products || []
    
    // ===== MODAL =====
    const showModal = ref(false)
    
    const form = ref({
        client_id: '',
        produits: [{ product_id: '', quantite: 1 }]
    })
    
    const addLine = () => {
        form.value.produits.push({ product_id: '', quantite: 1 })
    }
    
    const removeLine = (index) => {
        form.value.produits.splice(index, 1)
    }
    
    const submit = () => {
        router.post(route('orders.manual.store'), form.value, {
            onSuccess: () => {
                showModal.value = false
                form.value = { client_id: '', produits: [{ product_id: '', quantite: 1 }] }
            }
        })
    }
    
    // ===== STATUT UPDATE =====
    const updateStatus = (id, status) => {
        router.patch(route('orders.update', id), { status }, {
            preserveScroll: true,
            preserveState: true
        })
    }
    
    // ===== UTILS =====
    const formatPrice = (price) => new Intl.NumberFormat('fr-FR').format(price)
    const formatDate = (date) => new Date(date).toLocaleDateString('fr-FR')
    </script>
    
    <template>
    <AuthenticatedLayout>
        <Head title="Gestion des commandes" />
    
        <!-- HEADER -->
        <div class="flex justify-between items-center mb-6 bg-white p-5 rounded-xl shadow">
            <div>
                <h1 class="text-2xl font-bold text-gray-800">Gestion des commandes</h1>
                <p class="text-sm text-gray-500">Suivi et gestion des commandes clients</p>
            </div>
    
            <button
                @click="showModal = true"
                class="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
            >
                ＋ Ajouter une commande
            </button>
        </div>
    
        <!-- MODAL -->
        <div v-if="showModal" class="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div class="bg-white rounded-xl w-full max-w-3xl p-6">
                <div class="flex justify-between items-center mb-4">
                    <h2 class="text-xl font-bold">Nouvelle commande</h2>
                    <button @click="showModal = false" class="text-gray-400 hover:text-gray-600">✕</button>
                </div>
    
                <hr class="mb-4">
    
                <!-- Client -->
                <div class="mb-4">
                    <label class="block text-sm font-medium mb-1">Client</label>
                    <select v-model="form.client_id" class="w-full border rounded px-3 py-2">
                        <option value="">-- Choisir un client --</option>
                        <option v-for="c in clients" :key="c.id" :value="c.id">{{ c.name }}</option>
                    </select>
                </div>
    
                <!-- Produits -->
                <div class="space-y-3">
                    <div v-for="(ligne, index) in form.produits" :key="index" class="flex gap-3">
                        <select v-model="ligne.product_id" class="flex-1 border rounded px-2">
                            <option value="">Produit</option>
                            <option v-for="p in produits" :key="p.id" :value="p.id">{{ p.name }}</option>
                        </select>
    
                        <input type="number" min="1" v-model="ligne.quantite" class="w-24 border rounded px-2" />
    
                        <button
                            v-if="form.produits.length > 1"
                            @click="removeLine(index)"
                            class="text-red-600"
                        >✕</button>
                    </div>
                </div>
    
                <button @click="addLine" class="mt-3 text-indigo-600 text-sm">
                    + Ajouter un produit
                </button>
    
                <div class="flex justify-end gap-3 mt-6">
                    <button @click="showModal = false" class="px-4 py-2 border rounded">
                        Annuler
                    </button>
                    <button @click="submit" class="px-4 py-2 bg-indigo-600 text-white rounded">
                        Enregistrer
                    </button>
                </div>
            </div>
        </div>
    
        <!-- TABLE -->
        <div class="overflow-x-auto bg-white rounded-xl shadow">
            <table class="w-full text-sm">
                <thead class="bg-gray-100">
                    <tr>
                        <th class="p-3 text-left">#</th>
                        <th class="p-3 text-left">Client</th>
                        <th class="p-3 text-left">Produits</th>
                        <th class="p-3 text-left">Total</th>
                        <th class="p-3 text-left">Statut</th>
                        <th class="p-3 text-left">Date</th>
                    </tr>
                </thead>
    
                <tbody>
                    <tr
                        v-for="commande in commandes"
                        :key="commande.id"
                        class="border-t hover:bg-gray-50 transition align-top"
                    >
                        <td class="p-3 font-semibold">{{ commande.id }}</td>
    
                        <td class="p-3">{{ commande.client?.name ?? '—' }}</td>
    
                        <td class="p-3">
                            <ul class="space-y-1">
                                <li v-for="ligne in commande.lignes" :key="ligne.id">
                                    {{ ligne.product?.name }} — Qté {{ ligne.quantite ?? ligne.quantity }}
                                </li>
                            </ul>
                        </td>
    
                        <td class="p-3 font-bold text-indigo-700">
                            {{ formatPrice(commande.montant_ttc ?? commande.total) }} Ar
                        </td>
    
                        <td class="p-3">
                            <div class="flex items-center gap-2">
                                <span
                                    class="px-3 py-1 text-xs font-semibold rounded-full border"
                                    :class="statusClass(commande.status)"
                                >
                                    {{ statusLabel(commande.status) }}
                                </span>
    
                                <select
                                    class="text-xs border rounded px-2 py-1"
                                    :value="commande.status"
                                    @change="updateStatus(commande.id, $event.target.value)"
                                >
                                    <option value="en_attente">En attente</option>
                                    <option value="en_cours">En cours</option>
                                    <option value="livree">Livrée</option>
                                    <option value="annulee">Annulée</option>
                                </select>
                            </div>
                        </td>
    
                        <td class="p-3 text-gray-500">
                            {{ formatDate(commande.created_at) }}
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    </AuthenticatedLayout>
    </template>
    