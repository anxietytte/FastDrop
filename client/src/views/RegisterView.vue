<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const name = ref('')
const email = ref('')
const phone = ref('')
const password = ref('')
const agreeTerms = ref(false)
const error = ref('')

const handleRegister = () => {
  if (!name.value || !email.value || !phone.value || !password.value) {
    error.value = 'Заполните все поля'
    return
  }
  
  if (!email.value.includes('@')) {
    error.value = 'Некорректный email'
    return
  }
  
  if (password.value.length < 6) {
    error.value = 'Пароль должен содержать минимум 6 символов'
    return
  }
  
  if (!agreeTerms.value) {
    error.value = 'Необходимо согласиться с условиями'
    return
  }
  
  authStore.login(email.value)
  error.value = ''
  router.push('/')
}
</script>

<template>
  <div class="auth-page">
    <div class="auth-container">
      <h2 class="auth-title">Регистрация в FastDrop</h2>
      <p class="auth-subtitle">Создайте аккаунт, чтобы заказывать еду</p>
      
      <div v-if="error" class="error-message">{{ error }}</div>
      
      <form @submit.prevent="handleRegister" class="auth-form">
        <div class="form-group">
          <label for="name" class="form-label">Имя</label>
          <div class="input-wrapper">
            <input 
              type="text" 
              id="name" 
              v-model="name" 
              class="form-input" 
              placeholder="Ваше имя"
            />
          </div>
        </div>
        
        <div class="form-group">
          <label for="email" class="form-label">Email</label>
          <div class="input-wrapper">
            <input 
              type="email" 
              id="email" 
              v-model="email" 
              class="form-input" 
              placeholder="your@email.com"
            />
          </div>
        </div>
        
        <div class="form-group">
          <label for="phone" class="form-label">Телефон</label>
          <div class="input-wrapper">
            <input 
              type="tel" 
              id="phone" 
              v-model="phone" 
              class="form-input" 
              placeholder="+7 (999) 123-45-67"
            />
          </div>
        </div>
        
        <div class="form-group">
          <label for="password" class="form-label">Пароль</label>
          <div class="input-wrapper">
            <input 
              type="password" 
              id="password" 
              v-model="password" 
              class="form-input" 
              placeholder="Минимум 6 символов"
            />
          </div>
        </div>
        
        <div class="checkbox-group">
          <label class="checkbox-label">
            <input type="checkbox" v-model="agreeTerms" class="checkbox" />
            <span>Я согласен с условиями использования</span>
          </label>
        </div>
        
        <button type="submit" class="btn btn-primary btn-full">Зарегистрироваться</button>
      </form>
      
      <p class="auth-link">
        Уже есть аккаунт? 
        <router-link to="/login" class="link">Войти</router-link>
      </p>
    </div>
  </div>
</template>

<style scoped>
.auth-page {
  min-height: calc(100vh - 80px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px 20px;
  background: linear-gradient(135deg, #f8f9fa 0%, #fff3e0 100%);
}

.auth-container {
  background: var(--white);
  padding: 40px;
  border-radius: 20px;
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.1);
  width: 100%;
  max-width: 450px;
}

.auth-title {
  text-align: center;
  margin-bottom: 10px;
  color: var(--text-main);
  font-size: 28px;
}

.auth-subtitle {
  text-align: center;
  color: var(--text-muted);
  margin-bottom: 30px;
  font-size: 14px;
}

.error-message {
  background: #fee;
  color: #c00;
  padding: 12px;
  border-radius: 8px;
  margin-bottom: 20px;
  text-align: center;
  font-size: 14px;
}

.form-group {
  margin-bottom: 20px;
}

.form-label {
  display: block;
  margin-bottom: 8px;
  font-weight: 600;
  color: var(--text-main);
  font-size: 14px;
}

.input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

.input-icon {
  position: absolute;
  left: 15px;
  font-size: 18px;
  pointer-events: none;
}

.form-input {
  width: 100%;
  padding: 12px 12px 12px 45px;
  border: 2px solid var(--border);
  border-radius: 10px;
  font-size: 14px;
  outline: none;
  transition: 0.3s;
}

.form-input:focus {
  border-color: var(--primary);
  box-shadow: 0 0 0 3px rgba(255, 107, 0, 0.1);
}

.checkbox-group {
  margin-bottom: 25px;
}

.checkbox-label {
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  font-size: 14px;
  color: var(--text-muted);
}

.checkbox {
  width: 18px;
  height: 18px;
  cursor: pointer;
  accent-color: var(--primary);
}

.btn-full {
  width: 100%;
  padding: 14px;
  font-size: 16px;
  font-weight: 600;
  transition: 0.3s;
}

.btn-full:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(255, 107, 0, 0.3);
}

.auth-link {
  text-align: center;
  margin-top: 25px;
  color: var(--text-muted);
  font-size: 14px;
}

.link {
  color: var(--primary);
  font-weight: 600;
}

.link:hover {
  text-decoration: underline;
}
</style>