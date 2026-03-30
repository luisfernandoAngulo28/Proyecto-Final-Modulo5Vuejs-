<template>
  <div class="categories-view animate-fade-in">
    <div class="page-header">
      <div>
        <h1>Categorías</h1>
        <p class="text-muted">Gestiona las agrupaciones de tus productos</p>
      </div>
      <button @click="showModal = true" class="btn btn-primary">
        <span class="icon">➕</span> Nueva Categoría
      </button>
    </div>
    
    <div class="glass glass-card">
      <div class="table-container">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="cat in categories" :key="cat.id">
              <td>#{{ cat.id }}</td>
              <td style="font-weight: 600;">{{ cat.nombre }}</td>
              <td>
                <button class="btn btn-secondary btn-sm">
                  <span class="icon">✏️</span>
                </button>
              </td>
            </tr>
             <tr v-if="categories.length === 0 && !loading">
              <td colspan="3" style="text-align: center; padding: 3rem; color: var(--text-muted);">
                Aún no tienes categorías creadas.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
    
    <!-- Create Modal -->
    <div v-if="showModal" class="modal-overlay">
      <div class="glass modal-content animate-fade-in">
        <h2 style="margin-bottom: 1.5rem;">Crea una Categoría</h2>
        
        <form @submit.prevent="createCategory">
          <div class="form-group">
            <label>Nombre de la Categoría</label>
            <input 
              v-model="newCategory.nombre" 
              type="text" 
              placeholder="Ej: Electrónica" 
              required
              @input="validateName"
            />
             <span v-if="nameError" class="text-danger" style="font-size: 0.75rem;">{{ nameError }}</span>
          </div>
          
          <div class="modal-actions" style="display: flex; gap: 1rem; margin-top: 2rem;">
            <button type="button" @click="showModal = false" class="btn btn-secondary" style="flex: 1;">Cancelar</button>
            <button type="submit" class="btn btn-primary" style="flex: 1;" :disabled="loading || nameError">Crear Categoría</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import api from '../api/axios';

const categories = ref([]);
const loading = ref(false);
const showModal = ref(false);
const nameError = ref('');

const newCategory = ref({
  nombre: ''
});

const validateName = () => {
  if (/\d/.test(newCategory.value.nombre)) {
    nameError.value = 'El nombre no debe contener números.';
  } else {
    nameError.value = '';
  }
};

const fetchData = async () => {
  loading.value = true;
  try {
    const res = await api.get('/inventario/api/categorias/');
    categories.value = res.data.results || res.data;
  } catch (err) {
    console.error(err);
  } finally {
    loading.value = false;
  }
};

const createCategory = async () => {
  loading.value = true;
  try {
    await api.post('/inventario/api/categorias/', newCategory.value);
    showModal.value = false;
    newCategory.value.nombre = '';
    fetchData();
  } catch (err) {
    console.error(err);
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  fetchData();
});
</script>
