<script setup>
import { ref } from 'vue'

const name = ref('')
const email = ref('')
const phone = ref('')
const password = ref('')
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
  
  console.log('Регистрация:', {
    name: name.value,
    email: email.value,
    phone: phone.value,
    password: password.value
  })
  error.value = ''
  alert('Регистрация успешна!')
}
</script>

<template>
  <div class="auth-page">
    <div class="auth-container">
      <h2 class="auth-title">Регистрация в FastDrop</h2>
      
      <div v-if="error" class="error-message">{{ error }}</div>
      
      <form @submit.prevent="handleRegister" class="auth-form">
        <div class="form-group">
          <label for="name" class="form-label">Имя</label>
          <input 
            type="text" 
            id="name" 
            v-model="name" 
            class="form-input" 
            placeholder="Ваше имя"
          />
        </div>
        
        <div class="form-group">
          <label for="email" class="form-label">Email</label>
          <input 
            type="email" 
            id="email" 
            v-model="email" 
            class="form-input" 
            placeholder="your@email.com"
          />
        </div>
        
        <div class="form-group">
          <label for="phone" class="form-label">Телефон</label>
          <input 
            type="tel" 
            id="phone" 
            v-model="phone" 
            class="form-input" 
            placeholder="+7 (999) 123-45-67"
          />
        </div>
        
        <div class="form-group">
          <label for="password" class="form-label">Пароль</label>
          <input 
            type="password" 
            id="password" 
            v-model="password" 
            class="form-input" 
            placeholder="Минимум 6 символов"
          />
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
}

.auth-container {
  background: var(--white);
  padding: 40px;
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  width: 100%;
  max-width: 400px;
}

.auth-title {
  text-align: center;
  margin-bottom: 30px;
  color: var(--text-main);
}

.error-message {
  background: #fee;
  color: #c00;
  padding: 12px;
  border-radius: 8px;
  margin-bottom: 20px;
  text-align: center;
}

.form-group {
  margin-bottom: 20px;
}

.form-label {
  display: block;
  margin-bottom: 8px;
  font-weight: 600;
  color: var(--text-main);
}

.form-input {
  width: 100%;
  padding: 12px;
  border: 1px solid var(--border);
  border-radius: 8px;
  font-size: 14px;
  outline: none;
  transition: 0.2s;
}

.form-input:focus {
  border-color: var(--primary);
}

.btn-full {
  width: 100%;
  padding: 12px;
  font-size: 16px;
}

.auth-link {
  text-align: center;
  margin-top: 20px;
  color: var(--text-muted);
}

.link {
  color: var(--primary);
  font-weight: 600;
}

.link:hover {
  text-decoration: underline;
}
</style>