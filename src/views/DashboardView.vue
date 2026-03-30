<template>
  <div class="dashboard-layout">
    <!-- Sidebar -->
    <aside class="sidebar glass">
      <div class="sidebar-header">
        <div class="logo">
          <span class="icon">📦</span>
          <span>EcoApp</span>
        </div>
      </div>
      
      <nav class="sidebar-nav">
        <router-link :to="{ name: 'Home' }" class="nav-item" active-class="active">
          <span class="icon">🏠</span> Dashboard
        </router-link>
        <router-link :to="{ name: 'Products' }" class="nav-item" active-class="active">
          <span class="icon">🛒</span> Productos
        </router-link>
        <router-link :to="{ name: 'Categories' }" class="nav-item" active-class="active">
          <span class="icon">📂</span> Categorías
        </router-link>
        <router-link :to="{ name: 'Suppliers' }" class="nav-item" active-class="active">
          <span class="icon">🤝</span> Proveedores
        </router-link>
        <router-link :to="{ name: 'Movements' }" class="nav-item" active-class="active">
          <span class="icon">🔄</span> Movimientos
        </router-link>
      </nav>
      
      <div class="sidebar-footer">
        <button @click="handleLogout" class="btn btn-secondary w-full">
          <span class="icon">🚪</span> Salir
        </button>
      </div>
    </aside>
    
    <!-- Main Content -->
    <main class="main-content">
      <header class="top-bar glass">
        <div class="search-bar">
          <span class="icon">🔍</span>
          <input type="text" placeholder="Buscar en el sistema..." />
        </div>
        <div class="user-profile">
          <div class="user-info">
            <span class="user-name">Administrador</span>
            <span class="user-role">Super Administrador</span>
          </div>
          <div class="user-avatar">AD</div>
        </div>
      </header>
      
      <div class="content-wrapper">
        <router-view v-slot="{ Component }">
          <transition name="fade" mode="out-in">
            <component :is="Component" />
          </transition>
        </router-view>
      </div>
    </main>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth';

const router = useRouter();
const authStore = useAuthStore();

const handleLogout = () => {
  authStore.logout();
  router.push({ name: 'Login' });
};
</script>

<style scoped>
.dashboard-layout {
  display: flex;
  min-height: 100vh;
  background: var(--bg-darker);
}

/* Sidebar */
.sidebar {
  width: var(--sidebar-width);
  height: 100vh;
  position: fixed;
  left: 0;
  top: 0;
  display: flex;
  flex-direction: column;
  border-radius: 0;
  border-left: none;
  border-top: none;
  border-bottom: none;
  z-index: 100;
}

.sidebar-header {
  padding: 2rem;
  border-bottom: 1px solid var(--glass-border);
}

.logo {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--primary);
}

.sidebar-nav {
  flex: 1;
  padding: 2rem 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.875rem 1rem;
  text-decoration: none;
  color: var(--text-muted);
  border-radius: 12px;
  transition: all 0.2s ease;
  font-weight: 500;
}

.nav-item:hover {
  background: rgba(255, 255, 255, 0.05);
  color: var(--text-main);
}

.nav-item.active {
  background: rgba(16, 185, 129, 0.1);
  color: var(--primary);
}

.sidebar-footer {
  padding: 1.5rem;
  border-top: 1px solid var(--glass-border);
}

/* Main Content */
.main-content {
  flex: 1;
  margin-left: var(--sidebar-width);
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.top-bar {
  height: 80px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 2rem;
  border-radius: 0;
  border-top: none;
  border-left: none;
  border-right: none;
  position: sticky;
  top: 0;
  z-index: 90;
}

.search-bar {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  background: rgba(255, 255, 255, 0.05);
  padding: 0.5rem 1rem;
  border-radius: 10px;
  width: 100%;
  max-width: 400px;
}

.search-bar input {
  background: transparent;
  border: none;
  margin: 0;
  padding: 0.25rem 0;
  width: 100%;
}

.search-bar input:focus {
  background: transparent;
}

.user-profile {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.user-info {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
}

.user-name {
  font-weight: 600;
  font-size: 0.9375rem;
}

.user-role {
  font-size: 0.75rem;
  color: var(--text-muted);
}

.user-avatar {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  background: var(--primary);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 0.875rem;
}

.content-wrapper {
  padding: 2rem;
}

/* Transition */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.fade-enter-from {
  opacity: 0;
  transform: translateY(10px);
}

.fade-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

.w-full {
  width: 100%;
}
</style>
