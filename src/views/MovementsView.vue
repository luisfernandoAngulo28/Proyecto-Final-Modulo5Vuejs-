<template>
  <div class="movements-view animate-fade-in">
    <div class="page-header">
      <div>
        <h1>Movimientos de Inventario</h1>
        <p class="text-muted">Registro auditado de entradas y salidas</p>
      </div>
      <button @click="showModal = true" class="btn btn-primary">
        <span class="icon">🔄</span> Registrar Movimiento
      </button>
    </div>
    
    <div class="glass glass-card">
      <div class="table-container">
        <table>
          <thead>
            <tr>
              <th>Fecha</th>
              <th>Producto</th>
              <th>Tipo</th>
              <th>Cantidad</th>
              <th>Proveedor</th>
              <th>Notas</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="mv in formattedMovements" :key="mv.id">
              <td style="font-size: 0.875rem;">{{ formatDate(mv.fecha) }}</td>
              <td style="font-weight: 600;">{{ mv.producto_nombre }}</td>
              <td>
                <span :class="['badge', mv.tipo === 'entrada' ? 'badge-success' : 'badge-danger']">
                  {{ mv.tipo.toUpperCase() }}
                </span>
              </td>
              <td style="font-weight: 700;">{{ mv.cantidad }} {{ mv.tipo === 'entrada' ? '↑' : '↓' }}</td>
              <td>{{ mv.proveedor_nombre }}</td>
              <td style="font-size: 0.75rem; color: var(--text-muted);">{{ mv.observacion || '-' }}</td>
            </tr>
            <tr v-if="formattedMovements.length === 0 && !loading">
              <td colspan="6" style="text-align: center; padding: 3rem; color: var(--text-muted);">
                Aún no existen registros de movimientos.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
    
    <!-- Create Modal -->
    <div v-if="showModal" class="modal-overlay">
      <div class="glass modal-content animate-fade-in">
        <h2 style="margin-bottom: 1.5rem;">Registrar Movimiento</h2>
        
        <form @submit.prevent="createMovement">
          <div class="form-group">
            <label>Producto</label>
            <select v-model="newMovement.producto" required>
              <option value="" disabled>Selecciona un producto</option>
              <option v-for="p in products" :key="p.id" :value="p.id">{{ p.nombre }}</option>
            </select>
          </div>
          
          <div class="form-row" style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
            <div class="form-group">
              <label>Tipo de Operación</label>
              <select v-model="newMovement.tipo" required>
                <option value="entrada">Entrada (+)</option>
                <option value="salida">Salida (-)</option>
              </select>
            </div>
            <div class="form-group">
              <label>Cantidad</label>
              <input v-model.number="newMovement.cantidad" type="number" min="1" required />
            </div>
          </div>
          
          <div class="form-group">
            <label>Proveedor (Opcional)</label>
            <select v-model="newMovement.proveedor">
              <option value="">Ninguno / Ajuste Interno</option>
              <option v-for="s in suppliers" :key="s.id" :value="s.id">{{ s.nombre }}</option>
            </select>
          </div>
          
          <div class="form-group">
            <label>Observaciones</label>
            <textarea v-model="newMovement.observacion" rows="3" placeholder="Motivo del movimiento..."></textarea>
          </div>
          
          <div class="modal-actions" style="display: flex; gap: 1rem; margin-top: 2rem;">
            <button type="button" @click="showModal = false" class="btn btn-secondary" style="flex: 1;">Cancelar</button>
            <button type="submit" class="btn btn-primary" style="flex: 1;">Registrar Operación</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import api from '../api/axios';

const movements = ref([]);
const products = ref([]);
const suppliers = ref([]);
const loading = ref(false);
const showModal = ref(false);

const newMovement = ref({
  producto: '',
  tipo: 'entrada',
  cantidad: 1,
  proveedor: '',
  observacion: ''
});

const formatDate = (dateStr) => {
  const date = new Date(dateStr);
  return date.toLocaleString();
};

const fetchData = async () => {
  loading.value = true;
  try {
    const [mvRes, prodRes, supRes] = await Promise.all([
      api.get('/inventario/api/movimientos/'),
      api.get('/inventario/api/productos/'),
      api.get('/inventario/api/proveedores/')
    ]);
    movements.value = mvRes.data.results || mvRes.data;
    products.value = prodRes.data.results || prodRes.data;
    suppliers.value = supRes.data.results || supRes.data;
  } catch (err) {
    console.error(err);
  } finally {
    loading.value = false;
  }
};

const formattedMovements = computed(() => {
  return movements.value.map(mv => {
    const product = products.value.find(p => p.id === mv.producto);
    const supplier = suppliers.value.find(s => s.id === mv.proveedor);
    return {
      ...mv,
      producto_nombre: product ? product.nombre : `Producto #${mv.producto}`,
      proveedor_nombre: supplier ? supplier.nombre : (mv.proveedor ? `Proveedor #${mv.proveedor}` : 'Interno')
    };
  });
});

const createMovement = async () => {
  loading.value = true;
  const payload = { ...newMovement.value };
  if (!payload.proveedor) delete payload.proveedor;
  
  try {
    await api.post('/inventario/api/movimientos/', payload);
    showModal.value = false;
    newMovement.value = { producto: '', tipo: 'entrada', cantidad: 1, proveedor: '', observacion: '' };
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
