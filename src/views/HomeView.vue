<template>
  <div class="home-view animate-fade-in">
    <div class="page-header">
      <div>
        <h1>Resumen de Inventario</h1>
        <p class="text-muted">Estado actual de tu almacén</p>
      </div>
      <div class="header-actions">
        <button class="btn btn-secondary">
          <span class="icon">📥</span> Exportar PDF
        </button>
      </div>
    </div>
    
    <div class="dashboard-grid">
      <div class="glass stat-card">
        <div class="stat-icon" style="background: rgba(16, 185, 129, 0.1); color: #10b981;">
          🛒
        </div>
        <div class="stat-info">
          <h3>{{ stats.productsCount }}</h3>
          <p>Productos Totales</p>
        </div>
      </div>
      
      <div class="glass stat-card">
        <div class="stat-icon" style="background: rgba(59, 130, 246, 0.1); color: #3b82f6;">
          📂
        </div>
        <div class="stat-info">
          <h3>{{ stats.categoriesCount }}</h3>
          <p>Categorías</p>
        </div>
      </div>
      
      <div class="glass stat-card">
        <div class="stat-icon" style="background: rgba(245, 158, 11, 0.1); color: #f59e0b;">
          🤝
        </div>
        <div class="stat-info">
          <h3>{{ stats.suppliersCount }}</h3>
          <p>Proveedores</p>
        </div>
      </div>
      
      <div class="glass stat-card">
        <div class="stat-icon" style="background: rgba(239, 68, 68, 0.1); color: #ef4444;">
          ⚠️
        </div>
        <div class="stat-info">
          <h3>12</h3>
          <p>Stock Bajo</p>
        </div>
      </div>
    </div>
    
    <div class="content-row">
      <div class="glass chart-container" style="flex: 2; padding: 1.5rem;">
        <h3 style="margin-bottom: 1.5rem;">Movimientos Recientes</h3>
        <div class="placeholder-chart">
          <!-- Simplified placeholder for movements -->
          <div v-for="i in 5" :key="i" class="movement-item">
            <div class="m-icon" :class="i % 2 === 0 ? 'in' : 'out'">
              {{ i % 2 === 0 ? '↓' : '↑' }}
            </div>
            <div class="m-details">
              <span class="m-title">Producto de Ejemplo #{{ i }}</span>
              <span class="m-date">Hace {{ i }} horas</span>
            </div>
            <div class="m-amount" :class="i % 2 === 0 ? 'text-success' : 'text-danger'">
              {{ i % 2 === 0 ? '+' : '-' }}{{ i * 10 }} uds
            </div>
          </div>
        </div>
      </div>
      
      <div class="glass sidebar-stats" style="flex: 1; padding: 1.5rem;">
        <h3 style="margin-bottom: 1.5rem;">Distribución</h3>
        <p class="text-muted">Cargando datos del sistema...</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import api from '../api/axios';

const stats = ref({
  productsCount: 0,
  categoriesCount: 0,
  suppliersCount: 0,
});

const fetchStats = async () => {
  try {
    const productsRes = await api.get('/inventario/api/productos/');
    const categoriesRes = await api.get('/inventario/api/categorias/');
    const suppliersRes = await api.get('/inventario/api/proveedores/');
    
    stats.value.productsCount = productsRes.data.count || productsRes.data.length || 0;
    stats.value.categoriesCount = categoriesRes.data.count || categoriesRes.data.length || 0;
    stats.value.suppliersCount = suppliersRes.data.count || suppliersRes.data.length || 0;
  } catch (error) {
    console.error('Error fetching stats:', error);
  }
};

onMounted(() => {
  fetchStats();
});
</script>

<style scoped>
.content-row {
  display: flex;
  gap: 1.5rem;
}

.movement-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem 0;
  border-bottom: 1px solid var(--glass-border);
}

.movement-item:last-child {
  border-bottom: none;
}

.m-icon {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
}

.m-icon.in { background: rgba(16, 185, 129, 0.1); color: #10b981; }
.m-icon.out { background: rgba(239, 68, 68, 0.1); color: #ef4444; }

.m-details {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.m-title {
  font-weight: 500;
  font-size: 0.9375rem;
}

.m-date {
  font-size: 0.75rem;
  color: var(--text-muted);
}

.m-amount {
  font-weight: 600;
  font-size: 0.9375rem;
}

.text-success { color: #10b981; }
.text-danger { color: #ef4444; }
.text-muted { color: var(--text-muted); }
</style>
