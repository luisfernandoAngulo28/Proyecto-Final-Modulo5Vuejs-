<template>
  <div class="products-view animate-fade-in">
    <div class="page-header">
      <div>
        <h1>Gestión de Productos</h1>
        <p class="text-muted">Administra el catálogo de productos y existencias</p>
      </div>
      <button @click="showModal = true" class="btn btn-primary">
        <span class="icon">➕</span> Nuevo Producto
      </button>
    </div>
    
    <div class="glass glass-card">
      <div class="table-actions">
        <div class="filter-group">
          <input type="text" v-model="search" placeholder="Filtrar por nombre..." style="max-width: 300px; margin-bottom: 0;" />
        </div>
      </div>
      
      <div class="table-container">
        <table>
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Categoría</th>
              <th>Precio</th>
              <th>Unidades/Kg</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="product in filteredProducts" :key="product.id">
              <td>
                <div style="font-weight: 600;">{{ product.nombre }}</div>
                <div style="font-size: 0.75rem; color: var(--text-muted);">{{ product.descripcion }}</div>
              </td>
              <td>{{ product.categoria_nombre || 'Sin categoría' }}</td>
              <td>${{ product.precio }}</td>
              <td>{{ product.unidades }}</td>
              <td>
                <span :class="['badge', product.disponible ? 'badge-success' : 'badge-danger']">
                  {{ product.disponible ? 'Disponible' : 'Agotado' }}
                </span>
              </td>
              <td>
                <button class="btn btn-secondary btn-sm" style="padding: 0.4rem 0.8rem;">
                  <span class="icon">✏️</span>
                </button>
              </td>
            </tr>
            <tr v-if="filteredProducts.length === 0 && !loading">
              <td colspan="6" style="text-align: center; padding: 3rem; color: var(--text-muted);">
                No se encontraron productos.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
    
    <!-- Create Modal -->
    <div v-if="showModal" class="modal-overlay">
      <div class="glass modal-content animate-fade-in">
        <h2 style="margin-bottom: 1.5rem;">Añadir Nuevo Producto</h2>
        
        <form @submit.prevent="createProduct">
          <div class="form-group">
            <label>Nombre del Producto</label>
            <input 
              v-model="newProduct.nombre" 
              type="text" 
              placeholder="Ej: Teclado Mecánico" 
              required
              @input="validateName"
            />
            <span v-if="nameError" class="text-danger" style="font-size: 0.75rem;">{{ nameError }}</span>
          </div>
          
          <div class="form-group">
            <label>Categoría</label>
            <select v-model="newProduct.categoria" required>
              <option value="" disabled>Selecciona una categoría</option>
              <option v-for="cat in categories" :key="cat.id" :value="cat.id">
                {{ cat.nombre }}
              </option>
            </select>
          </div>
          
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
            <div class="form-group">
              <label>Precio (Debe ser PAR)</label>
              <input 
                v-model.number="newProduct.price_input" 
                type="number" 
                step="0.01"
                placeholder="0.00" 
                required
                @input="validatePrice"
              />
              <span v-if="priceError" class="text-danger" style="font-size: 0.75rem;">{{ priceError }}</span>
            </div>
            <div class="form-group">
              <label>Unidades/Kg</label>
              <select v-model="newProduct.unidades" required>
                <option value="u">Unidades</option>
                <option value="kg">Kilogramos</option>
              </select>
            </div>
          </div>
          
          <div class="form-group">
            <label>Descripción</label>
            <textarea v-model="newProduct.descripcion" rows="3" placeholder="Detalles del producto..."></textarea>
          </div>
          
          <div class="form-group" style="display: flex; align-items: center; gap: 0.5rem; margin-top: 1rem;">
             <input v-model="newProduct.disponible" type="checkbox" style="width: auto; margin: 0;" />
             <label style="margin: 0;">Disponible para la venta</label>
          </div>
          
          <div v-if="apiError" class="api-error" style="margin-top: 1rem; color: #ef4444; background: rgba(239, 68, 68, 0.1); padding: 0.5rem; border-radius: 4px; font-size: 0.8rem;">
            <div v-if="typeof apiError === 'string'">{{ apiError }}</div>
            <ul v-else style="padding-left: 1rem; margin: 0;">
              <li v-for="(val, key) in apiError" :key="key">
                <strong>{{ key }}:</strong> {{ Array.isArray(val) ? val.join(', ') : val }}
              </li>
            </ul>
          </div>
          
          <div class="modal-actions" style="display: flex; gap: 1rem; margin-top: 2rem;">
            <button type="button" @click="showModal = false" class="btn btn-secondary" style="flex: 1;">Cancelar</button>
            <button type="submit" class="btn btn-primary" style="flex: 1;" :disabled="loading || priceError || nameError">Guardar</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import api from '../api/axios';

const products = ref([]);
const categories = ref([]);
const loading = ref(false);
const showModal = ref(false);
const search = ref('');
const priceError = ref('');
const nameError = ref('');
const apiError = ref('');

const newProduct = ref({
  nombre: '',
  categoria: '',
  price_input: '',
  unidades: 'u',
  descripcion: '',
  disponible: true
});

const filteredProducts = computed(() => {
  let list = products.value;
  if (search.value) {
    list = list.filter(p => 
      p.nombre.toLowerCase().includes(search.value.toLowerCase())
    );
  }
  
  // Resolve category name manually since backend only returns ID
  return list.map(product => {
    const cat = categories.value.find(c => c.id === product.categoria);
    return {
      ...product,
      categoria_nombre: cat ? cat.nombre : 'Sin categoría'
    };
  });
});

const validateName = () => {
  if (/\d/.test(newProduct.value.nombre)) {
    nameError.value = 'El nombre no debe contener números.';
  } else {
    nameError.value = '';
  }
};

const validatePrice = () => {
  const p = parseFloat(newProduct.value.price_input);
  if (isNaN(p)) {
    priceError.value = '';
    return;
  }
  if (Math.round(p) % 2 !== 0) {
    priceError.value = 'El precio debe ser un número par (Regla de negocio).';
  } else {
    priceError.value = '';
  }
};

const fetchData = async () => {
  loading.value = true;
  try {
    const [prodRes, catRes] = await Promise.all([
      api.get('/inventario/api/productos/'),
      api.get('/inventario/api/categorias/')
    ]);
    products.value = prodRes.data.results || prodRes.data;
    categories.value = catRes.data.results || catRes.data;
  } catch (err) {
    console.error('Error fetching data:', err);
  } finally {
    loading.value = false;
  }
};

const createProduct = async () => {
  apiError.value = '';
  loading.value = true;
  
  // Transform price to number
  const data = { 
    ...newProduct.value,
    precio: newProduct.value.price_input
  };
  delete data.price_input;
  
  try {
    await api.post('/inventario/api/productos/', data);
    showModal.value = false;
    // Reset form
    newProduct.value = {
      nombre: '', categoria: '', price_input: '', unidades: 'u', descripcion: '', disponible: true
    };
    fetchData();
  } catch (err) {
    apiError.value = err.response?.data || 'Error al crear el producto. Revisa los datos.';
    console.error(err);
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  fetchData();
});
</script>

<style scoped>
.table-actions {
  display: flex;
  justify-content: space-between;
  margin-bottom: 1.5rem;
}

.api-error {
  border: 1px solid rgba(239, 68, 68, 0.2);
}
</style>
