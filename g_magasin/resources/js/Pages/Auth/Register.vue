<script setup>
    import InputError from '@/Components/InputError.vue';
    import InputLabel from '@/Components/InputLabel.vue';
    import PrimaryButton from '@/Components/PrimaryButton.vue';
    import TextInput from '@/Components/TextInput.vue';
    import { Head, Link, useForm } from '@inertiajs/vue3';
    
    const form = useForm({
        name: '',
        first_name: '',
        address: '',
        phone_number: '',
        email: '',
        password: '',
        password_confirmation: '',
    });
    
    const submit = () => {
        form.post(route('register'), {
            onFinish: () => form.reset('password', 'password_confirmation'),
        });
    };
    </script>
    
    <template>
      <Head title="Inscription" />
    
      <!-- Flèche retour flottante -->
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
    
      <!-- Fond -->
      <div class="relative min-h-screen flex items-center justify-center px-4">
        <div 
          class="absolute inset-0"
          :style="{
            backgroundImage: 'url(/storage/Image/fond.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat'
          }"
        ></div>
        <div class="absolute inset-0 bg-black bg-opacity-10"></div>
    
        <!-- Formulaire -->
        <div class="relative w-full max-w-md bg-white bg-opacity-90 rounded-2xl shadow-2xl p-10 space-y-6 backdrop-blur-sm">
          <h2 class="text-3xl font-bold text-center text-gray-900">Créer un compte</h2>
    
          <form @submit.prevent="submit" class="space-y-5">
    
            <!-- Nom -->
            <div>
              <InputLabel for="name" value="Nom (de Famille)" />
              <TextInput
                id="name"
                type="text"
                class="mt-1 block w-full border-gray-300 rounded-lg shadow-sm focus:ring-yellow-400 focus:border-yellow-400"
                v-model="form.name"
                required
              />
              <InputError class="mt-2" :message="form.errors.name" />
            </div>
    
            <!-- Prénom -->
            <div>
              <InputLabel for="first_name" value="Prénom" />
              <TextInput
                id="first_name"
                type="text"
                class="mt-1 block w-full border-gray-300 rounded-lg shadow-sm focus:ring-yellow-400 focus:border-yellow-400"
                v-model="form.first_name"
                required
              />
              <InputError class="mt-2" :message="form.errors.first_name" />
            </div>
    
            <!-- Adresse -->
            <div>
              <InputLabel for="address" value="Adresse" />
              <TextInput
                id="address"
                type="text"
                class="mt-1 block w-full border-gray-300 rounded-lg shadow-sm focus:ring-yellow-400 focus:border-yellow-400"
                v-model="form.address"
                required
              />
              <InputError class="mt-2" :message="form.errors.address" />
            </div>
    
            <!-- Téléphone -->
            <div>
              <InputLabel for="phone_number" value="N° Téléphone" />
              <TextInput
                id="phone_number"
                type="text"
                class="mt-1 block w-full border-gray-300 rounded-lg shadow-sm focus:ring-yellow-400 focus:border-yellow-400"
                v-model="form.phone_number"
                required
              />
              <InputError class="mt-2" :message="form.errors.phone_number" />
            </div>
    
            <!-- Email -->
            <div>
              <InputLabel for="email" value="Adresse E-Mail" />
              <TextInput
                id="email"
                type="email"
                class="mt-1 block w-full border-gray-300 rounded-lg shadow-sm focus:ring-yellow-400 focus:border-yellow-400"
                v-model="form.email"
                required
              />
              <InputError class="mt-2" :message="form.errors.email" />
            </div>
    
            <!-- Mot de passe -->
            <div>
              <InputLabel for="password" value="Mot de passe" />
              <TextInput
                id="password"
                type="password"
                class="mt-1 block w-full border-gray-300 rounded-lg shadow-sm focus:ring-yellow-400 focus:border-yellow-400"
                v-model="form.password"
                required
              />
              <InputError class="mt-2" :message="form.errors.password" />
            </div>
    
            <!-- Confirmer mot de passe -->
            <div>
              <InputLabel for="password_confirmation" value="Confirmer le mot de passe" />
              <TextInput
                id="password_confirmation"
                type="password"
                class="mt-1 block w-full border-gray-300 rounded-lg shadow-sm focus:ring-yellow-400 focus:border-yellow-400"
                v-model="form.password_confirmation"
                required
              />
              <InputError class="mt-2" :message="form.errors.password_confirmation" />
            </div>
    
            <!-- Bouton S'inscrire -->
            <PrimaryButton
              type="submit"
              class="w-full py-3 text-white bg-yellow-500 hover:bg-yellow-600 rounded-lg font-semibold text-lg"
              :class="{ 'opacity-25': form.processing }"
              :disabled="form.processing"
            >
              S'inscrire
            </PrimaryButton>
          </form>
    
          <p class="text-center text-sm text-gray-700">
            Déjà un compte ? 
            <Link :href="route('login')" class="text-yellow-500 hover:text-yellow-600 underline">
              Se connecter
            </Link>
          </p>
        </div>
      </div>
    </template>
    