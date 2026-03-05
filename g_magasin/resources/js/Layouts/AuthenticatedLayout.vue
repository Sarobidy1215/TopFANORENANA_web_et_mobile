<script setup>
    import { ref, computed } from 'vue'
    import { usePage, Link } from '@inertiajs/vue3'
    
    // Sidebar mobile
    const sidebarOpen = ref(false)
    
    // Récupération utilisateur
    const page = usePage()
    const user = page.props.auth.user
    
    // Rôles - TES CODES ORIGINAUX GARDÉS ICI
    const isAdminOrStock = computed(() => Number(user?.role_id) === 1 || Number(user?.role_id) === 2)
    const isClient = computed(() => Number(user?.role_id) === 3)
    
    // Détecter si on est sur le Dashboard (pour les stats)
    const isDashboard = computed(() => page.component === 'Dashboard')
    
    // Tes stats
    const stats = ref([
        { title: 'Produits en stock', value: 128, icon: '📦' },
        { title: 'Commandes en attente', value: 24, icon: '🛒' },
        { title: 'Clients actifs', value: 56, icon: '👥' },
    ])
    </script>
    
    <template>
        <div class="flex h-screen bg-gray-100">
            <aside class="bg-white w-64 shadow-md flex-shrink-0 hidden md:flex flex-col justify-between border-r">
                <div>
                    <div class="px-6 py-4 flex items-center justify-center border-b">
                        <Link href="/">
                            <img src="/storage/Image/logo.jpg" alt="Logo" class="h-16 w-auto object-contain" 
                                 onerror="this.src='https://placehold.co/160x80?text=LOGO'" />
                        </Link>
                    </div>
                    <nav class="flex-1 px-4 py-6 space-y-2 font-sans">
                        <Link href="/dashboard" class="block px-4 py-2 rounded-md text-gray-700 hover:bg-indigo-50 hover:text-indigo-700 font-medium">Tableau de bord</Link>
                        <Link v-if="isAdminOrStock" href="/products" class="block px-4 py-2 rounded-md text-gray-700 hover:bg-indigo-50 font-medium">Gestion des Produits</Link>
                        <Link v-if="isAdminOrStock" href="/orders" class="block px-4 py-2 rounded-md text-gray-700 hover:bg-indigo-50 font-medium">Gestion des Commandes</Link>
                        <Link v-if="isAdminOrStock" href="/stocks" class="block px-4 py-2 rounded-md text-gray-700 hover:bg-indigo-50 font-medium font-bold text-indigo-600">Gestion de Stock</Link>
                        <Link v-if="isClient" href="/catalogue" class="block px-4 py-2 rounded-md text-gray-700 hover:bg-indigo-50 font-medium">Catalogue</Link>
                        <Link v-if="isClient" href="/orders/my" class="block px-4 py-2 rounded-md text-gray-700 hover:bg-indigo-50 font-medium">Mes commandes</Link>
                    </nav>
                </div>
    
                <div class="px-4 py-6 border-t border-gray-200 bg-gray-50">
                    <p class="text-gray-900 font-bold truncate">{{ user?.name }}</p>
                    <p class="text-gray-500 text-xs truncate mb-4">{{ user?.email }}</p>
                    <Link :href="route('profile.edit')" class="block px-4 py-2 text-sm text-gray-700 hover:bg-white rounded border mb-2 text-center">Profil</Link>
                    <Link :href="route('logout')" method="post" as="button" class="w-full px-4 py-2 text-sm text-white bg-red-600 hover:bg-red-700 rounded font-bold">Déconnexion</Link>
                </div>
            </aside>
    
            <div class="flex-1 flex flex-col overflow-hidden">
                <header class="bg-white shadow-sm h-16 flex items-center justify-between px-6 md:hidden border-b">
                    <button @click="sidebarOpen = !sidebarOpen" class="p-2 rounded-md text-gray-600 hover:bg-gray-100">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </button>
                    <img src="/storage/Image/logo.jpg" class="h-10 w-auto" />
                    <div class="w-6"></div>
                </header>
    
                <main class="flex-1 overflow-auto">
                    <div class="p-4 md:p-6">
                        <slot />
                    </div>
    
                    <div v-if="isDashboard" class="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-2">
                        <div v-for="stat in stats" :key="stat.title" class="bg-white shadow rounded-xl p-6 flex items-center space-x-4 border border-gray-100">
                            <div class="text-4xl">{{ stat.icon }}</div>
                            <div>
                                <p class="text-gray-500 font-medium">{{ stat.title }}</p>
                                <p class="text-2xl font-bold text-gray-900">{{ stat.value }}</p>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
    
            <div v-if="sidebarOpen" @click="sidebarOpen = false" class="fixed inset-0 bg-black/50 z-40 md:hidden"></div>
            <aside :class="sidebarOpen ? 'translate-x-0' : '-translate-x-full'" 
                   class="fixed inset-y-0 left-0 w-64 bg-white shadow-xl z-50 md:hidden transition-transform duration-300 ease-in-out flex flex-col">
                <div class="p-6 border-b flex justify-between items-center">
                    <img src="/storage/Image/logo.jpg" class="h-12 w-auto" />
                    <button @click="sidebarOpen = false" class="text-2xl text-gray-400">✕</button>
                </div>
                <nav class="flex-1 p-4 space-y-3">
                    <Link href="/dashboard" @click="sidebarOpen = false" class="block p-3 rounded-lg text-gray-700 hover:bg-indigo-50">Tableau de bord</Link>
                    <Link v-if="isAdminOrStock" href="/products" @click="sidebarOpen = false" class="block p-3 rounded-lg text-gray-700">Gestion Produits</Link>
                    <Link v-if="isAdminOrStock" href="/stocks" @click="sidebarOpen = false" class="block p-3 rounded-lg bg-indigo-50 text-indigo-700 font-bold">Gestion Stock</Link>
                    </nav>
            </aside>
        </div>
    </template>