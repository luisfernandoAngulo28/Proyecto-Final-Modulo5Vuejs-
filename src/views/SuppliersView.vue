<template>
  <div class="suppliers-view animate-fade-in">
    <div class="page-header">
      <div>
        <h1>Proveedores</h1>
        <p class="text-muted">Directorio de empresas y contactos</p>
      </div>
      <button @click="showModal = true" class="btn btn-primary">
        <span class="icon">➕</span> Nuevo Proveedor
      </button>
    </div>
    
    <div class="glass glass-card">
      <div class="table-container">
        <table>
          <thead>
            <tr>
              <th>Empresa</th>
              <th>Contacto</th>
              <th>Ubicación</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="sup in suppliers" :key="sup.id">
              <td style="font-weight: 600;">{{ sup.nombre }}</td>
              <td>
                <div style="font-size: 0.875rem;">{{ sup.email }}</div>
                <div style="font-size: 0.75rem; color: var(--text-muted);">{{ sup.telefono }}</div>
              </td>
              <td style="font-size: 0.875rem;">{{ sup.ciudad || '-' }}</td>
              <td>
                <button class="btn btn-secondary btn-sm">
                  <span class="icon">✏️</span>
                </button>
              </td>
            </tr>
            <tr v-if="suppliers.length === 0 && !loading">
              <td colspan="4" style="text-align: center; padding: 3rem; color: var(--text-muted);">
                Aún no tienes proveedores registrados.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
    
    <!-- Create Modal -->
    <div v-if="showModal" class="modal-overlay">
      <div class="glass modal-content animate-fade-in" style="max-width: 600px;">
        <h2 style="margin-bottom: 1.5rem;">Registro de Proveedor</h2>
        
        <form @submit.prevent="createSupplier">
          <div class="form-group">
            <label>Nombre de la Empresa</label>
            <input v-model="newSupplier.nombre" type="text" placeholder="Ej: Tech Logistics" required />
          </div>
          
          <div class="form-row" style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
             <div class="form-group">
               <label>Correo Electrónico</label>
               <input v-model="newSupplier.email" type="email" placeholder="contacto@empresa.com" required />
             </div>
             <div class="form-group">
               <label>Teléfono</label>
               <input v-model="newSupplier.telefono" type="text" placeholder="+591 ..." />
             </div>
          </div>
          
          <div class="form-group">
            <label>Ciudad</label>
            <input v-model="newSupplier.ciudad" type="text" placeholder="Santa Cruz, La Paz..." />
          </div>
          
          <div class="modal-actions" style="display: flex; gap: 1rem; margin-top: 2rem;">
            <button type="button" @click="showModal = false" class="btn btn-secondary" style="flex: 1;">Cancelar</button>
            <button type="submit" class="btn btn-primary" style="flex: 1;">Registrar</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import api from '../api/axios';

const suppliers = ref([]);
const loading = ref(false);
const showModal = ref(false);

const newSupplier = ref({
  nombre: '',
  email: '',
  telefono: '',
  ciudad: ''
});

const fetchData = async () => {
  loading.value = true;
  try {
    const res = await api.get('/inventario/api/proveedores/');
    suppliers.value = res.data.results || res.data;
  } catch (err) {
    console.error(err);
  } finally {
    loading.value = false;
  }
};

const createSupplier = async () => {
  loading.value = true;
  try {
    await api.post('/inventario/api/proveedores/', newSupplier.value);
    showModal.value = false;
    newSupplier.value = { nombre: '', email: '', telefono: '', ciudad: '' };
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
