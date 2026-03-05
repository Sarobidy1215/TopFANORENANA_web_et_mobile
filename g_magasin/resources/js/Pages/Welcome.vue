<script setup>
    import GuestLayout from '@/Layouts/GuestLayout.vue'
    import { useForm, usePage, router } from '@inertiajs/vue3'
    import { ref, onMounted, onUnmounted, computed } from 'vue'
    
    // Props
    const props = defineProps({
        products: { type: Array, default: () => [] }
    })
    
    // Page & utilisateur
    const page = usePage()
    const currentUserId = page.props.auth.user ? page.props.auth.user.id : null
    
    // Panier
    const cart = ref([])
    const isCartOpen = ref(false)
    
    // Slider
    const currentSlide = ref(0)
    const sliderImages = [
        "/storage/Image/1.jpg","/storage/Image/2.jpg","/storage/Image/3.jpg",
        "/storage/Image/4.jpg","/storage/Image/5.jpg","/storage/Image/6.jpg"
    ]
    
    let slideInterval = null
    onMounted(() => {
        const savedCart = localStorage.getItem('quincaillerie_cart')
        if (savedCart) cart.value = JSON.parse(savedCart)
        slideInterval = setInterval(nextSlide, 5000)
    })
    onUnmounted(() => { if (slideInterval) clearInterval(slideInterval) })
    
    const saveCart = () => localStorage.setItem('quincaillerie_cart', JSON.stringify(cart.value))
    
    const getImageUrl = (product) => {
        if (product.image_url) return product.image_url
        const path = product.image
        if (!path) return "https://placehold.co/400x400/e2e8f0/64748b?text=Image+Indisponible"
        if (path.startsWith('http')) return path
        return `/storage/${path.replace('public/', '')}`
    }
    
    const addToCart = (product) => {
        const existing = cart.value.find(item => item.id === product.id)
        if (existing) {
            if (existing.quantity < product.quantity) existing.quantity++
        } else {
            cart.value.push({
                id: product.id,
                product_id: product.id,
                name: product.name,
                price: product.price,
                image: getImageUrl(product),
                quantity: 1,
                max_stock: product.quantity
            })
        }
        saveCart()
        isCartOpen.value = true
    }
    
    const removeFromCart = (index) => {
        cart.value.splice(index, 1)
        saveCart()
    }
    
    const cartTotal = computed(() => cart.value.reduce((t,i) => t + i.price*i.quantity, 0))
    
    // Formulaire et envoi
    const form = useForm({
        lignes: []
    })

    
    const submitOrder = () => {
    if (!currentUserId) {
        router.get(route('login'))
        return
    }

    if (cart.value.length === 0) {
        alert("Votre panier est vide.")
        return
    }

    form.lignes = cart.value.map(item => ({
        product_id: item.id,
        quantity: item.quantity,
        unit_price: item.price
    }))

    form.post(route('orders.store'), {
        onSuccess: () => {
            cart.value = []
            saveCart()
            isCartOpen.value = false
        }
    })
}

    
    // Slider
    const nextSlide = () => currentSlide.value = (currentSlide.value + 1) % sliderImages.length
    const prevSlide = () => currentSlide.value = (currentSlide.value - 1 + sliderImages.length) % sliderImages.length
    
    const formatPrice = (price) => new Intl.NumberFormat('fr-FR').format(price)+' Ar'
    const handleImageError = (e) => { e.target.src = "https://placehold.co/400x400/e2e8f0/64748b?text=Image+Indisponible" }
    </script>
    
    
    
    
    <template>
        <Head title="Quincaillerie - Accueil" />
    
        <GuestLayout>
            <!-- BOUTON FLOTTANT PANIER -->
            <button 
                @click="isCartOpen = true"
                class="fixed bottom-8 right-8 z-50 bg-blue-600 text-white p-4 rounded-full shadow-2xl hover:bg-blue-700 transition-transform hover:scale-110 flex items-center gap-2"
            >
                <span class="text-2xl">🛒</span>
                <span v-if="cart.length > 0" class="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center border-2 border-white">
                    {{ cart.length }}
                </span>
            </button>
    
            <!-- TIROIR DU PANIER -->
            <div v-if="isCartOpen" class="fixed inset-0 z-[60] overflow-hidden">
                <div class="absolute inset-0 bg-slate-900/50 backdrop-blur-sm" @click="isCartOpen = false"></div>
                <div class="absolute inset-y-0 right-0 max-w-full flex">
                    <div class="w-screen max-w-md bg-white shadow-xl flex flex-col border-l">
                        <div class="p-6 border-b flex items-center justify-between">
                            <h2 class="text-xl font-bold text-slate-900">Mon Panier</h2>
                            <button @click="isCartOpen = false" class="text-slate-400 hover:text-slate-500 text-2xl">×</button>
                        </div>
    
                        <div class="flex-1 overflow-y-auto p-6 space-y-4">
                            <div v-if="cart.length === 0" class="text-center py-12">
                                <p class="text-slate-400 text-lg">Votre panier est vide</p>
                            </div>
                            <div v-for="(item, index) in cart" :key="index" class="flex items-center gap-4 bg-slate-50 p-3 rounded-2xl">
                                <img :src="item.image" class="w-16 h-16 object-cover rounded-lg bg-white shadow-sm" />
                                <div class="flex-1">
                                    <h4 class="font-bold text-slate-800 text-sm">{{ item.name }}</h4>
                                    <p class="text-blue-600 font-bold">{{ formatPrice(item.price) }}</p>
                                    <div class="flex items-center gap-2 mt-1">
                                        <span class="text-xs text-slate-500 font-medium italic">Qté: {{ item.quantity }}</span>
                                    </div>
                                </div>
                                <button @click="removeFromCart(index)" class="text-red-400 hover:text-red-600 p-2 transition-colors">🗑️</button>
                            </div>
                        </div>
    
                        <div v-if="cart.length > 0" class="p-6 border-t bg-slate-50">
                            <div v-if="form.errors.items" class="mb-4 p-3 bg-red-100 text-red-700 rounded-lg text-sm font-medium">
                                {{ form.errors.items }}
                            </div>
    
                            <div class="flex items-center justify-between mb-4">
                                <span class="text-slate-600 font-medium">Total à payer</span>
                                <span class="text-2xl font-black text-slate-900">{{ formatPrice(cartTotal) }}</span>
                            </div>
                            <button 
                                @click="submitOrder"
                                :disabled="form.processing"
                                class="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold text-lg hover:bg-blue-700 transition shadow-lg shadow-blue-200 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {{ form.processing ? 'Traitement en cours...' : 'Confirmer la commande' }}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
    
            <!-- CONTENU DE LA PAGE -->
            <div class="min-h-screen bg-slate-50 py-12">
                <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <!-- HERO SECTION -->
                    <div id="accueil" class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
                        <div class="space-y-6">
                            <div class="inline-block px-4 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-bold uppercase tracking-wider">
                                Qualité Professionnelle
                            </div>
                            <h1 class="text-5xl font-extrabold text-slate-900 leading-tight">
                                Expert <span class="text-blue-600">Quincaillerie</span>
                            </h1>
                            <p class="text-lg text-slate-600 max-w-lg">
                                Tout l'équipement nécessaire pour vos travaux, sélectionné pour sa durabilité.
                            </p>
                        </div>
    
                        <!-- SLIDER -->
                        <div class="relative h-[400px] rounded-[2rem] overflow-hidden shadow-2xl border-8 border-white bg-white">
                            <div class="flex h-full transition-transform duration-1000 ease-in-out" :style="{ transform: `translateX(-${currentSlide * 100}%)` }">
                                <div v-for="(img, i) in sliderImages" :key="i" class="min-w-full h-full">
                                    <img :src="img" @error="handleImageError" class="w-full h-full object-cover" alt="Promotion" />
                                </div>
                            </div>
                            <button @click="prevSlide" class="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 backdrop-blur rounded-full flex items-center justify-center shadow hover:bg-white transition">‹</button>
                            <button @click="nextSlide" class="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 backdrop-blur rounded-full flex items-center justify-center shadow hover:bg-white transition">›</button>
                        </div>
                    </div>
    
                    <!-- GRILLE DE PRODUITS -->
                    <div id="articles" class="flex items-center gap-4 mb-10">
                        <h2 class="text-3xl font-bold text-slate-800 tracking-tight">
                            Nos Articles
                        </h2>
                        <div class="h-1 flex-1 bg-slate-200 rounded-full"></div>
                    </div>

    
                    <div v-if="!products || products.length === 0" class="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-slate-200">
                        <p class="text-slate-500 font-medium">Aucun produit disponible.</p>
                    </div>
    
                    <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        <div v-for="product in products" :key="product.id" class="group bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 p-4">
                            <div class="aspect-square rounded-2xl bg-slate-50 mb-4 overflow-hidden flex items-center justify-center p-4 relative">
                                <img 
                                    :src="getImageUrl(product)" 
                                    @error="handleImageError"
                                    class="max-h-full max-w-full object-contain group-hover:scale-110 transition duration-500"
                                    :alt="product.name"
                                />
                                <div v-if="product.quantity <= 0" class="absolute inset-0 bg-white/70 flex items-center justify-center backdrop-blur-[1px]">
                                    <span class="bg-slate-800 text-white px-3 py-1 rounded-lg font-bold text-xs uppercase">Épuisé</span>
                                </div>
                            </div>
    
                            <div class="space-y-2">
                                <h3 class="font-bold text-slate-800 truncate">{{ product.name }}</h3>
                                <p class="text-sm text-slate-500 line-clamp-2 h-10">{{ product.description }}</p>
                                
                                <div class="pt-4 flex items-center justify-between border-t border-slate-50">
                                    <div class="flex flex-col">
                                        <span class="text-xs font-bold text-slate-400">Prix</span>
                                        <span class="text-xl font-black text-blue-600">{{ formatPrice(product.price) }}</span>
                                    </div>
                                    <button 
                                        @click="addToCart(product)"
                                        :disabled="product.quantity <= 0" 
                                        class="w-12 h-12 bg-slate-900 text-white rounded-2xl flex items-center justify-center hover:bg-blue-600 transition-colors disabled:opacity-30 active:scale-95"
                                    >
                                        🛒
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </GuestLayout>
        <!-- FOOTER -->
        <footer id="magasins" class="bg-[#1e3a5a] text-white mt-20">

        <div class="max-w-8xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-4 gap-10">

            <!-- LOGO + DESCRIPTION -->
            <div>
                <img 
                    src="/storage/Image/logo.jpg"
                    class="h-20 mb-4"
                    alt="Logo"
                />
                <p class="text-sm text-white/80 leading-relaxed">
                    Votre quincaillerie de confiance.  
                    Matériaux et équipements professionnels pour tous vos travaux.
                </p>
            </div>

            <!-- MAGASINS -->
            <div>
                <h3 class="font-bold text-lg mb-4 text-[#D4AF37]">Nos magasins</h3>
                <ul class="space-y-3 text-sm text-white/90">
                    <li>
                        📍 <strong>Antananarivo</strong><br>
                        Analakely, près du marché
                    </li>
                    <li>
                        📍 <strong>Toamasina</strong><br>
                        Boulevard Ratsimilaho
                    </li>
                    <li>
                        📍 <strong>Antsirabe</strong><br>
                        Centre-ville
                    </li>
                </ul>
            </div>

            <!-- CONTACT -->
            <div>
                <h3 class="font-bold text-lg mb-4 text-[#D4AF37]">Contact</h3>
                <ul class="space-y-3 text-sm">
                    <li>📞 +261 34 00 000 00</li>
                    <li>📧 contact@fanorenana.mg</li>
                    <li>🕒 Lun - Sam : 8h - 17h</li>
                </ul>
            </div>

            <!-- LIENS UTILES -->
            <div>
                <h3 class="font-bold text-lg mb-4 text-[#D4AF37]">Liens utiles</h3>
                <ul class="space-y-3 text-sm">
                    <li><a href="#" class="hover:text-[#D4AF37]">Nos produits</a></li>
                    <li><a href="#" class="hover:text-[#D4AF37]">Promotions</a></li>
                    <li><a href="#" class="hover:text-[#D4AF37]">Nos magasins</a></li>
                    <li><a href="#" class="hover:text-[#D4AF37]">Contact</a></li>
                </ul>
            </div>

        </div>

        <!-- BARRE BASSE -->
        <div class="border-t border-white/20 py-4 text-center text-sm text-white/70">
            © {{ new Date().getFullYear() }} Fanorenana Quincaillerie — Tous droits réservés
        </div>
    </footer>

    </template>