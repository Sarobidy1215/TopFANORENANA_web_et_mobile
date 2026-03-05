<script setup>
    import { Link } from '@inertiajs/vue3';
    
    /**
     * Simulation de la fonction route pour éviter les erreurs de compilation.
     * Dans un environnement de production Laravel, cette fonction est fournie par Ziggy.
     */
    const route = function(name) {
        const routes = {
            'home': '/',
            'login': '/login',
            'register': '/register'
        };
        return routes[name] || '#';
    };
    import { router } from '@inertiajs/vue3'

const scrollToSection = (id) => {
    const el = document.getElementById(id)

    if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
    } else {
        // si on n'est pas sur la page d'accueil
        router.visit('/', {
            onFinish: () => {
                setTimeout(() => {
                    const target = document.getElementById(id)
                    if (target) target.scrollIntoView({ behavior: 'smooth' })
                }, 300)
            }
        })
    }
}

    </script>
    
    <template>
        <div class="min-h-screen bg-white text-black">
            <!-- FOND GLOBAL -->
        <div
            class="fixed inset-0 -z-10"
            style="
                background-image: url('/storage/Image/fond1.jpg');
                background-size: cover;
                background-position: center;
            "
        ></div>

        <!-- OVERLAY POUR LISIBILITÉ -->
        <div class="fixed inset-0 bg-white/70 -z-10"></div>

            <!-- Barre supérieure -->
            <div class="bg-white text-black text-xs py-2 px-4 sm:px-10 flex justify-between items-center border-b border-gray-100">
                
            </div>
    
            <!-- En-tête -->
            <header class="bg-[#1e3a5a]/95 backdrop-blur-md px-4 sm:px-10 sticky top-0 z-50 shadow-lg">
                <div class="max-w-8xl mx-auto flex items-center justify-between gap-10">
                    <!-- Section Logo -->
                    <div class="shrink-0">
                        <Link href="/">
                            <img 
                                src="/storage/Image/logo.jpg" 
                                alt="Logo" 
                                class="h-32 w-80 object-contain block brightness-110"
                                onerror="this.src='https://placehold.co/800x320/1e3a5a/FFFFFF?text=LOGO'"
                            />
                        </Link>
                    </div>
    
                    <!-- Barre de recherche -->
                    <div class="flex-grow max-w-4xl flex">
                        <div class="relative w-full flex shadow-sm bg-white rounded-md overflow-hidden">
                            <select class="bg-gray-50 border-none text-sm text-gray-700 focus:ring-0 cursor-pointer">
                                <option>Toutes les catégories</option>
                            </select>
                            <input 
                                type="text" 
                                placeholder="Rechercher un produit..." 
                                class="w-full border-none focus:ring-0 px-4 text-black"
                            />
                            <button class="bg-gray-100 px-8 hover:bg-gray-200 border-l border-gray-200 transition-colors">
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                            </button>
                        </div>
                    </div>
    
                    <!-- Actions Utilisateur -->
                    <div class="flex items-center space-x-6">
                        <!-- Bouton S'inscrire -->
                        <Link :href="route('register')" class="text-[#D4AF37] font-bold text-sm uppercase tracking-wider hover:text-white transition-colors border border-[#D4AF37] px-4 py-2 rounded-md hover:bg-[#D4AF37]">
                            S'inscrire
                        </Link>
    
                        <!-- Icône Connexion -->
                        <Link :href="route('login')" class="text-[#D4AF37] hover:scale-110 transition-transform">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                        </Link>
    
                        <!-- Icône Panier -->
                        <Link href="#" class="text-[#D4AF37] hover:scale-110 transition-transform relative">
                            <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                            </svg>
                            <span class="absolute -top-1 -right-2 bg-red-600 text-white text-[10px] font-bold rounded-full h-5 w-5 flex items-center justify-center">0</span>
                        </Link>
                    </div>
                </div>
            </header>
    
            <!-- Navigation principale -->
            <nav class="bg-white border-b border-gray-200 text-black">
                <div class="max-w-8xl mx-auto flex items-center justify-between text-sm font-bold uppercase tracking-wider">
                    
                    <!-- Liens de navigation à GAUCHE -->
                    <div class="flex">
                        <button
                            @click="scrollToSection('accueil')"
                            class="py-5 px-8 hover:bg-gray-50 hover:text-blue-600 transition-all border-b-2 border-transparent hover:border-blue-600"
                        >
                            Accueil
                        </button>

                        <button
                            @click="scrollToSection('magasins')"
                            class="py-5 px-8 hover:bg-gray-50 hover:text-blue-600 transition-all border-b-2 border-transparent hover:border-blue-600"
                        >
                            Nos Magasins
                        </button>

                        <button
                            @click="scrollToSection('articles')"
                            class="py-5 px-8 hover:bg-gray-50 hover:text-orange-600 transition-all border-b-2 border-transparent hover:border-orange-600"
                        >
                            Nos Articles
                        </button>

                    </div>
    
                    <!-- Bouton Catégories à DROITE -->
                    <button class="bg-black text-white py-5 px-10 flex items-center hover:bg-gray-800 transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                        Catégories
                    </button>
                </div>
            </nav>
    
            <!-- Contenu principal -->
            <main >

                <div >
                    <slot />
                </div>
            </main>
        </div>
    </template>