<script setup>
    import Checkbox from '@/Components/Checkbox.vue';
    import InputError from '@/Components/InputError.vue';
    import InputLabel from '@/Components/InputLabel.vue';
    import PrimaryButton from '@/Components/PrimaryButton.vue';
    import TextInput from '@/Components/TextInput.vue';
    import { Head, Link, useForm } from '@inertiajs/vue3';
    
    defineProps({
        canResetPassword: Boolean,
        status: String,
    });
    
    const form = useForm({
        email: '',
        password: '',
        remember: false,
    });
    
    const submit = () => {
        form.post(route('login'), {
            onFinish: () => form.reset('password'),
        });
    };
    </script>
    
    <template>
      <Head title="Se connecter" />
    
      <div class="relative min-h-screen flex flex-col items-center justify-center px-4 bg-gray-100">
    
        <!-- Flèche retour bien visible -->
       <!-- Flèche retour bien visible -->
        <div class="absolute top-6 left-6">
        <Link 
            href="/" 
            class="flex items-center justify-center w-14 h-14 bg-black bg-opacity-90 border-2 border-yellow-400 rounded-full shadow-2xl hover:bg-opacity-100 hover:scale-110 transition transform"
        >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-7 w-7 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M15 19l-7-7 7-7" />
            </svg>
        </Link>
        </div>

    
        <!-- Image de fond avec overlay plus léger -->
        <div 
          class="absolute inset-0"
          :style="{
            backgroundImage: 'url(/storage/Image/fond.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat'
          }"
        ></div>
        <div class="absolute inset-0 bg-black bg-opacity-15"></div> <!-- Opacité réduite -->
         <!-- Flèche retour flottante dans le coin supérieur gauche -->
        <div class="fixed top-6 left-6 z-50">
        <Link 
            href="/" 
            class="flex items-center justify-center w-16 h-16 bg-black bg-opacity-80 border-2 border-yellow-400 rounded-full shadow-2xl hover:bg-opacity-100 hover:scale-110 transition transform"
        >
            <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M15 19l-7-7 7-7" />
            </svg>
        </Link>
        </div>
    
        <!-- Formulaire -->
        <div class="relative w-full max-w-md bg-white bg-opacity-95 rounded-2xl shadow-2xl p-10 space-y-6 backdrop-blur-sm">
          <h2 class="text-3xl font-bold text-center text-gray-900">Se connecter</h2>
    
          <div v-if="status" class="text-sm font-medium text-green-600 text-center">
            {{ status }}
          </div>
         

    
          <form @submit.prevent="submit" class="space-y-5">
            <div>
              <InputLabel for="email" value="Email" />
              <TextInput
                id="email"
                type="email"
                class="mt-1 block w-full border-gray-300 rounded-lg shadow-sm focus:ring-yellow-400 focus:border-yellow-400"
                v-model="form.email"
                required
                autofocus
                autocomplete="username"
              />
              <InputError class="mt-2" :message="form.errors.email" />
            </div>
    
            <div>
              <InputLabel for="password" value="Mot de passe" />
              <TextInput
                id="password"
                type="password"
                class="mt-1 block w-full border-gray-300 rounded-lg shadow-sm focus:ring-yellow-400 focus:border-yellow-400"
                v-model="form.password"
                required
                autocomplete="current-password"
              />
              <InputError class="mt-2" :message="form.errors.password" />
            </div>
    
            <div class="flex items-center justify-between">
              <label class="flex items-center space-x-2">
                <Checkbox name="remember" v-model:checked="form.remember" />
                <span class="text-sm text-gray-600">Se souvenir de moi</span>
              </label>
    
              <Link
                v-if="canResetPassword"
                :href="route('password.request')"
                class="text-sm text-yellow-500 hover:text-yellow-600 underline"
              >
                Mot de passe oublié ?
              </Link>
            </div>
    
            <!-- Bouton S'inscrire -->
            <Link
              :href="route('register')"
              class="w-full block text-center py-3 text-yellow-500 font-semibold border border-yellow-500 rounded-lg hover:bg-yellow-50 transition"
            >
              S'inscrire
            </Link>
    
            <!-- Bouton Se connecter plus contrasté -->
            <PrimaryButton
              type="submit"
              class="w-full py-3 text-white bg-yellow-600 hover:bg-yellow-700 rounded-lg font-semibold text-lg shadow-md transition"
              :class="{ 'opacity-25': form.processing }"
              :disabled="form.processing"
            >
              Se connecter
            </PrimaryButton>
          </form>
        </div>
      </div>
    </template>
    