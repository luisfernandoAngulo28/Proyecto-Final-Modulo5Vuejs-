<template>
  <div class="login-page">
    <div class="glass glass-card animate-fade-in">
      <div class="login-header">
        <div class="logo-circle">
          <span class="icon">📦</span>
        </div>
        <h1>EcoApp Inventario</h1>
        <p>Inicia sesión para gestionar tu stock</p>
      </div>
      
      <form @submit.prevent="handleLogin" class="login-form">
        <div class="form-group">
          <label for="username">Usuario</label>
          <input 
            type="text" 
            id="username" 
            v-model="username" 
            placeholder="Introduce tu usuario" 
            required 
            :disabled="loading"
          />
        </div>
        
        <div class="form-group">
          <label for="password">Contraseña</label>
          <input 
            type="password" 
            id="password" 
            v-model="password" 
            placeholder="••••••••" 
            required 
            :disabled="loading"
          />
        </div>
        
        <div v-if="error" class="error-message">
          {{ error }}
        </div>
        
        <button type="submit" class="btn btn-primary w-full" :disabled="loading">
          <span v-if="loading">Iniciando sesión...</span>
          <span v-else>Entrar al sistema</span>
        </button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth';

const router = useRouter();
const authStore = useAuthStore();

const username = ref('admin'); // Default for testing
const password = ref('admin123'); // Default for testing
const loading = ref(false);
const error = ref('');

const handleLogin = async () => {
  loading.ref = true;
  error.value = '';
  
  const success = await authStore.login(username.value, password.value);
  
  if (success) {
    router.push({ name: 'Home' });
  } else {
    error.value = 'Usuario o contraseña incorrectos. Por favor, inténtalo de nuevo.';
  }
  
  loading.value = false;
};
</script>

<style scoped>
.login-page {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  padding: 1.5rem;
  background: radial-gradient(circle at top left, #0f172a, #020617);
}

.login-header {
  text-align: center;
  margin-bottom: 2.5rem;
}

.logo-circle {
  width: 64px;
  height: 64px;
  background: var(--primary);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1.5rem;
  font-size: 2rem;
  box-shadow: 0 0 20px rgba(16, 185, 129, 0.3);
}

.login-header h1 {
  font-size: 1.875rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
}

.login-header p {
  color: var(--text-muted);
}

.error-message {
  background: rgba(239, 68, 68, 0.1);
  color: #ef4444;
  padding: 0.75rem;
  border-radius: 8px;
  font-size: 0.875rem;
  margin-bottom: 1.5rem;
  border: 1px solid rgba(239, 68, 68, 0.2);
}

.w-full {
  width: 100%;
}
</style>
