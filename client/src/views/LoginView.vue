<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const router = useRouter()
const authStore = useAuthStore()
const email = ref('')
const password = ref('')

const handleLogin = async () => {
  if (!email.value || !password.value) { authStore.error = 'Заполните все поля'; return }
  const ok = await authStore.login(email.value, password.value)
  if (ok) router.push('/')
}
</script>

<template>
  <div class="auth-page">
    <div class="auth-container">
      <h2 class="auth-title">Вход в FastDrop</h2>
      <div v-if="authStore.error" class="error-message">{{ authStore.error }}</div>
      <form @submit.prevent="handleLogin">
        <div class="form-group">
          <label class="form-label">Email</label>
          <input type="email" v-model="email" class="form-input" placeholder="your@email.com" />
        </div>
        <div class="form-group">
          <label class="form-label">Пароль</label>
          <input type="password" v-model="password" class="form-input" placeholder="Введите пароль" />
        </div>
        <button type="submit" class="btn btn-primary btn-full" :disabled="authStore.loading">
          {{ authStore.loading ? 'Вход...' : 'Войти' }}
        </button>
      </form>
      <p class="auth-link">Нет аккаунта? <router-link to="/register" class="link">Зарегистрироваться</router-link></p>
    </div>
  </div>
</template>

<style scoped>
.auth-page { min-height: calc(100vh - 80px); display: flex; align-items: center; justify-content: center; padding: 40px 20px; }
.auth-container { background: var(--white); padding: 40px; border-radius: 16px; box-shadow: 0 4px 20px rgba(0,0,0,0.08); width: 100%; max-width: 400px; }
.auth-title { text-align: center; margin-bottom: 30px; }
.error-message { background: #fee; color: #c00; padding: 12px; border-radius: 8px; margin-bottom: 20px; text-align: center; }
.form-group { margin-bottom: 20px; }
.form-label { display: block; margin-bottom: 8px; font-weight: 600; }
.form-input { width: 100%; padding: 12px; border: 1px solid var(--border); border-radius: 8px; font-size: 14px; outline: none; }
.form-input:focus { border-color: var(--primary); }
.btn-full { width: 100%; padding: 12px; font-size: 16px; }
.btn-full:disabled { opacity: 0.6; }
.auth-link { text-align: center; margin-top: 20px; color: var(--text-muted); }
.link { color: var(--primary); font-weight: 600; }
</style>