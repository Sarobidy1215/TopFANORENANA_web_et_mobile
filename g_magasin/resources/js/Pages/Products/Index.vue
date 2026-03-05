<script setup>
    import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout.vue';
    import PrimaryButton from '@/Components/PrimaryButton.vue';
    import DangerButton from '@/Components/DangerButton.vue';
    import SecondaryButton from '@/Components/SecondaryButton.vue';
    import Modal from '@/Components/Modal.vue';
    import TextInput from '@/Components/TextInput.vue';
    import InputLabel from '@/Components/InputLabel.vue';
    import InputError from '@/Components/InputError.vue';
    import { Head, useForm, router } from '@inertiajs/vue3';
    import { ref } from 'vue';
    
    const props = defineProps({
        products: Array
    });
    
    const showCreateModal = ref(false);
    const showEditModal = ref(false);
    const showDeleteModal = ref(false);
    const productToDelete = ref(null);
    const imagePreview = ref(null);
    
    // Formulaire distinct pour la création
    const createForm = useForm({
        name: '',
        description: '',
        price: '',
        quantity: '',
        image: null,
    });
    
    // Formulaire distinct pour l'édition
    const editForm = useForm({
        id: null,
        name: '',
        description: '',
        price: '',
        quantity: '',
        image: null,
    });
    
    const onImageChange = (e, mode) => {
        const file = e.target.files[0];
        if (!file) return;

        if (mode === 'create') {
            createForm.image = file;
        } else {
            editForm.image = file;
        }
        imagePreview.value = URL.createObjectURL(file);
    };

    const openCreateModal = () => {
        imagePreview.value = null;
        createForm.reset();
        showCreateModal.value = true;
    };

    const openEditModal = (product) => {
        editForm.id = product.id;
        editForm.name = product.name;
        editForm.description = product.description || '';
        editForm.price = product.price;
        editForm.quantity = product.quantity;
        imagePreview.value = product.image_url; 
        showEditModal.value = true;
    };
    
    const openDeleteModal = (product) => {
        productToDelete.value = product;
        showDeleteModal.value = true;
    };
    
    const closeModals = () => {
        showCreateModal.value = false;
        showEditModal.value = false;
        showDeleteModal.value = false;
        productToDelete.value = null;
        imagePreview.value = null;
    };
    
    const submitCreate = () => {
        createForm.post(route('products.store'), {
            onSuccess: () => closeModals(),
        });
    };
    
    const submitEdit = () => {
        router.post(route('products.update', editForm.id), {
            _method: 'put',
            ...editForm.data(),
        }, {
            forceFormData: true,
            onSuccess: () => closeModals(),
        });
    };
    
    const submitDelete = () => {
        if (!productToDelete.value) return;
        router.delete(route('products.destroy', productToDelete.value.id), {
            onSuccess: () => closeModals(),
        });
    };
</script>

<template>
    <Head title="Gestion des Produits" />

    <AuthenticatedLayout>
        <template #header>
            <h2 class="font-semibold text-xl text-gray-800 leading-tight">Gestion des Produits</h2>
        </template>

        <div class="py-12">
            <div class="max-w-7xl mx-auto sm:px-6 lg:px-8">
                <div class="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                    <div class="p-6 bg-white border-b border-gray-200">
                        
                        <div class="mb-6 flex justify-between items-center">
                            <h3 class="text-lg font-bold text-gray-700">Inventaire et Vitrine</h3>
                            <PrimaryButton @click="openCreateModal">
                                + Ajouter un Produit
                            </PrimaryButton>
                        </div>

                        <div class="overflow-x-auto border rounded-lg">
                            <table class="min-w-full divide-y divide-gray-200">
                                <thead class="bg-gray-50">
                                    <tr>
                                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Image</th>
                                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Produit</th>
                                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Prix</th>
                                        <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Stock</th>
                                        <th class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                                    </tr>
                                </thead>
                                <tbody class="bg-white divide-y divide-gray-200">
                                    <tr v-for="product in products" :key="product.id" class="hover:bg-gray-50 transition">
                                        <td class="px-6 py-4 whitespace-nowrap">
                                            <div class="w-16 h-16 rounded overflow-hidden bg-gray-100 border">
                                                <img v-if="product.image_url" :src="product.image_url" class="w-full h-full object-cover" />
                                            </div>
                                        </td>
                                        <td class="px-6 py-4">
                                            <div class="text-sm font-bold text-gray-900">{{ product.name }}</div>
                                            <div class="text-xs text-gray-500">{{ product.description }}</div>
                                        </td>
                                        <td class="px-6 py-4 whitespace-nowrap text-sm text-indigo-600 font-semibold">
                                            {{ product.price }} MAD
                                        </td>
                                        <td class="px-6 py-4 whitespace-nowrap text-sm">
                                            {{ product.quantity }} unités
                                        </td>
                                        <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                            <button @click="openEditModal(product)" class="text-indigo-600 hover:text-indigo-900 mr-3">Editer</button>
                                            <button @click="openDeleteModal(product)" class="text-red-600 hover:text-red-900">Supprimer</button>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- MODAL : AJOUTER -->
        <Modal :show="showCreateModal" @close="closeModals">
            <div class="p-6">
                <h3 class="text-lg font-bold text-gray-900 mb-6">Ajouter un Produit</h3>
                <form @submit.prevent="submitCreate">
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div class="space-y-4">
                            <InputLabel value="Image du produit" />
                            <div class="relative border-2 border-dashed border-gray-300 rounded-xl overflow-hidden bg-gray-50 h-48 flex items-center justify-center">
                                <img v-if="imagePreview" :src="imagePreview" class="w-full h-full object-contain" />
                                <span v-else class="text-gray-400 text-sm">Cliquer pour uploader</span>
                                <input type="file" @change="onImageChange($event, 'create')" class="absolute inset-0 opacity-0 cursor-pointer" />
                            </div>
                            <InputError :message="createForm.errors.image" />
                        </div>
                        <div class="space-y-4">
                            <div>
                                <InputLabel value="Nom" />
                                <TextInput v-model="createForm.name" class="mt-1 block w-full" required />
                                <InputError :message="createForm.errors.name" />
                            </div>
                            <div class="grid grid-cols-2 gap-4">
                                <div>
                                    <InputLabel value="Prix" />
                                    <TextInput type="number" v-model="createForm.price" class="mt-1 block w-full" required />
                                </div>
                                <div>
                                    <InputLabel value="Quantité" />
                                    <TextInput type="number" v-model="createForm.quantity" class="mt-1 block w-full" required />
                                </div>
                            </div>
                            <div>
                                <InputLabel value="Description" />
                                <textarea v-model="createForm.description" class="mt-1 block w-full border-gray-300 rounded-md shadow-sm"></textarea>
                            </div>
                        </div>
                    </div>
                    <div class="mt-6 flex justify-end gap-3">
                        <SecondaryButton @click="closeModals">Annuler</SecondaryButton>
                        <PrimaryButton :disabled="createForm.processing">Créer</PrimaryButton>
                    </div>
                </form>
            </div>
        </Modal>

        <!-- MODAL : MODIFIER -->
        <Modal :show="showEditModal" @close="closeModals">
            <div class="p-6">
                <h3 class="text-lg font-bold text-gray-900 mb-6">Modifier le Produit</h3>
                <form @submit.prevent="submitEdit">
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div class="space-y-4">
                            <InputLabel value="Image du produit" />
                            <div class="relative border-2 border-dashed border-gray-300 rounded-xl overflow-hidden bg-gray-50 h-48 flex items-center justify-center">
                                <img v-if="imagePreview" :src="imagePreview" class="w-full h-full object-contain" />
                                <input type="file" @change="onImageChange($event, 'edit')" class="absolute inset-0 opacity-0 cursor-pointer" />
                            </div>
                            <InputError :message="editForm.errors.image" />
                        </div>
                        <div class="space-y-4">
                            <div>
                                <InputLabel value="Nom" />
                                <TextInput v-model="editForm.name" class="mt-1 block w-full" required />
                                <InputError :message="editForm.errors.name" />
                            </div>
                            <div class="grid grid-cols-2 gap-4">
                                <div>
                                    <InputLabel value="Prix" />
                                    <TextInput type="number" v-model="editForm.price" class="mt-1 block w-full" required />
                                </div>
                                <div>
                                    <InputLabel value="Quantité" />
                                    <TextInput type="number" v-model="editForm.quantity" class="mt-1 block w-full" required />
                                </div>
                            </div>
                            <div>
                                <InputLabel value="Description" />
                                <textarea v-model="editForm.description" class="mt-1 block w-full border-gray-300 rounded-md shadow-sm"></textarea>
                            </div>
                        </div>
                    </div>
                    <div class="mt-6 flex justify-end gap-3">
                        <SecondaryButton @click="closeModals">Annuler</SecondaryButton>
                        <PrimaryButton :disabled="editForm.processing">Enregistrer</PrimaryButton>
                    </div>
                </form>
            </div>
        </Modal>

        <!-- MODAL : SUPPRESSION -->
        <Modal :show="showDeleteModal" @close="closeModals">
            <div class="p-6 text-center">
                <h3 class="text-xl font-bold text-red-600 mb-4">Confirmer la suppression</h3>
                <p>Retirer <strong>{{ productToDelete?.name }}</strong> ?</p>
                <div class="mt-6 flex justify-center gap-4">
                    <SecondaryButton @click="closeModals">Annuler</SecondaryButton>
                    <DangerButton @click="submitDelete">Supprimer</DangerButton>
                </div>
            </div>
        </Modal>
    </AuthenticatedLayout>
</template>