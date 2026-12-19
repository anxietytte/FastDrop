<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "../stores/auth";

const router = useRouter();
const authStore = useAuthStore();
const form = ref({ name: "", email: "", phone: "", password: "" });
const fieldErrors = ref({});
const successMessage = ref("");

const handleRegister = async () => {
  fieldErrors.value = {};
  successMessage.value = "";
  const result = await authStore.register(form.value);
  if (result.success) {
    successMessage.value = "Регистрация успешна! Переходим ко входу...";
    setTimeout(() => router.push("/login"), 1500);
  } else {
    fieldErrors.value = result.errors;
  }
};

const getFieldError = (f) => fieldErrors.value[f]?.[0] || "";
</script>

<template>
  <div class="auth-page">
    <div class="auth-container">
      <h2 class="auth-title">Регистрация в FastDrop</h2>
      <div v-if="successMessage" class="success-message">{{ successMessage }}</div>
      <form @submit.prevent="handleRegister">
        <div class="form-group">
          <label class="form-label">Имя</label>
          <input
            type="text"
            v-model="form.name"
            class="form-input"
            :class="{ 'input-error': getFieldError('name') }"
          />
          <div v-if="getFieldError('name')" class="field-error">
            {{ getFieldError("name") }}
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">Email</label>
          <input
            type="email"
            v-model="form.email"
            class="form-input"
            :class="{ 'input-error': getFieldError('email') }"
          />
          <div v-if="getFieldError('email')" class="field-error">
            {{ getFieldError("email") }}
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">Телефон</label>
          <input
            type="tel"
            v-model="form.phone"
            class="form-input"
            placeholder="+7 900 000-00-00"
            :class="{ 'input-error': getFieldError('phone') }"
          />
          <div v-if="getFieldError('phone')" class="field-error">
            {{ getFieldError("phone") }}
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">Пароль</label>
          <input
            type="password"
            v-model="form.password"
            class="form-input"
            :class="{ 'input-error': getFieldError('password') }"
          />
          <div v-if="getFieldError('password')" class="field-error">
            {{ getFieldError("password") }}
          </div>
        </div>
        <button
          type="submit"
          class="btn btn-primary btn-full"
          :disabled="authStore.loading"
        >
          {{ authStore.loading ? "Регистрация..." : "Зарегистрироваться" }}
        </button>
      </form>
      <p class="auth-link">
        Уже есть аккаунт? <router-link to="/login" class="link">Войти</router-link>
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
}
.error-message {
  background: #fee;
  color: #c00;
  padding: 12px;
  border-radius: 8px;
  margin-bottom: 20px;
  text-align: center;
}
.success-message {
  background: #e8f5e9;
  color: #388e3c;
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
}
.form-input {
  width: 100%;
  padding: 12px;
  border: 1px solid var(--border);
  border-radius: 8px;
  font-size: 14px;
  outline: none;
}
.form-input:focus {
  border-color: var(--primary);
}
.form-input.input-error {
  border-color: #d32f2f;
}
.field-error {
  color: #d32f2f;
  font-size: 12px;
  margin-top: 4px;
}
.btn-full {
  width: 100%;
  padding: 12px;
  font-size: 16px;
}
.btn-full:disabled {
  opacity: 0.6;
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
</style>
