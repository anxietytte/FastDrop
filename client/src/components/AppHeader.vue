<script setup>
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const router = useRouter()
const authStore = useAuthStore()

onMounted(() => {
  authStore.checkAuth()
})

const handleLogout = () => {
  authStore.logout()
  router.push('/')
}
</script>

<template>
  <header class="header">
    <div class="container header__inner">
      <router-link to="/" class="header__logo">
        FastDrop
      </router-link>

      <div class="header__search">
        <input type="text" placeholder="Найти блюдо..." class="search-input" />
      </div>

      <div class="header__actions">
        <button class="btn btn-outline">Корзина</button>
        
        <!-- Если не авторизован - показываем "Войти" -->
        <router-link v-if="!authStore.isAuthenticated" to="/login" class="btn btn-primary">
          Войти
        </router-link>
        
        <!-- Если авторизован - показываем "Личный кабинет" и "Выйти" -->
        <template v-else>
          <router-link to="/profile" class="btn btn-outline">
            Личный кабинет
          </router-link>
          <button @click="handleLogout" class="btn btn-primary">
            Выйти
          </button>
        </template>
      </div>
    </div>
  </header>
</template>

<style scoped>
.header {
  background-color: var(--white);
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  padding: 15px 0;
  position: sticky;
  top: 0;
  z-index: 100;
}

.header__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}

.header__logo {
  font-size: 24px;
  font-weight: 800;
  color: var(--primary);
}

.header__search {
  flex-grow: 1;
  max-width: 400px;
}

.search-input {
  width: 100%;
  padding: 10px 15px;
  border: 1px solid var(--border);
  border-radius: 20px;
  outline: none;
  font-size: 14px;
}

.search-input:focus {
  border-color: var(--primary);
}

.header__actions {
  display: flex;
  gap: 10px;
}

.header__actions .btn {
  display: inline-block;
}
</style>