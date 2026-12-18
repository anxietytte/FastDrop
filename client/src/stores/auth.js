import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAuthStore = defineStore('auth', () => {
  const isAuthenticated = ref(false)
  const user = ref(null)
  const loading = ref(false)
  const error = ref('')

  const initTestUsers = () => {
  let users = JSON.parse(localStorage.getItem('users') || '[]')
    
  const hasAdmin = users.find(u => u.email === 'admin@mail.ru')
  const hasCourier = users.find(u => u.email === 'courier@mail.ru')
  
  if (!hasAdmin) {
    users.push({ id: users.length + 1, name: 'Admin', email: 'admin@mail.ru', password: '123456', phone: '+7 900 000-00-01', role: 'admin' })
  }
  if (!hasCourier) {
    users.push({ id: users.length + 1, name: 'Иван Петров', email: 'courier@mail.ru', password: '123456', phone: '+7 900 000-00-02', role: 'courier' })
  }
  
  localStorage.setItem('users', JSON.stringify(users))
  }

  const login = (email, password) => {
    loading.value = true
    error.value = ''
    const users = JSON.parse(localStorage.getItem('users') || '[]')
    const found = users.find(u => u.email === email && u.password === password)
    if (found) {
      user.value = { id: found.id, name: found.name, email: found.email, role: found.role }
      isAuthenticated.value = true
      localStorage.setItem('token', 'local-token')
      localStorage.setItem('user', JSON.stringify(user.value))
      loading.value = false
      return true
    }
    error.value = 'Неверный email или пароль'
    loading.value = false
    return false
  }

  const register = (data) => {
    loading.value = true
    error.value = ''
    const users = JSON.parse(localStorage.getItem('users') || '[]')
    const errors = {}
    if (!data.name) errors.name = ['Введите имя']
    else if (data.name[0] !== data.name[0].toUpperCase()) errors.name = ['Имя с заглавной буквы']
    if (!data.email) errors.email = ['Введите email']
    else if (users.find(u => u.email === data.email)) errors.email = ['Email уже занят']
    if (!data.phone) errors.phone = ['Введите телефон']
    if (!data.password || data.password.length < 3) errors.password = ['Минимум 3 символа']
    if (Object.keys(errors).length) { loading.value = false; return { success: false, errors } }
    users.push({ id: users.length + 1, ...data, role: 'client' })
    localStorage.setItem('users', JSON.stringify(users))
    loading.value = false
    return { success: true }
  }

  const logout = () => {
    isAuthenticated.value = false
    user.value = null
    localStorage.removeItem('token')
    localStorage.removeItem('user')
  }

  const checkAuth = () => {
    const token = localStorage.getItem('token')
    const saved = localStorage.getItem('user')
    if (token && saved) {
      isAuthenticated.value = true
      user.value = JSON.parse(saved)
    }
  }

  return { isAuthenticated, user, loading, error, login, register, logout, checkAuth, initTestUsers }
})