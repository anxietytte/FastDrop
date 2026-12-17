import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAuthStore = defineStore('auth', () => {
  const isAuthenticated = ref(false)
  const user = ref(null)

  const login = (email) => {
    isAuthenticated.value = true
    user.value = { email }
    localStorage.setItem('token', 'fake-token-123')
  }

  const logout = () => {
    isAuthenticated.value = false
    user.value = null
    localStorage.removeItem('token')
  }

  const checkAuth = () => {
    const token = localStorage.getItem('token')
    if (token) {
      isAuthenticated.value = true
    }
  }

  return { isAuthenticated, user, login, logout, checkAuth }
})