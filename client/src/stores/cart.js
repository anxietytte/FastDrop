import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useCartStore = defineStore('cart', () => {
  const items = ref(JSON.parse(localStorage.getItem('cart')) || [])

  const save = () => localStorage.setItem('cart', JSON.stringify(items.value))

  const totalCount = computed(() => items.value.reduce((sum, item) => sum + item.quantity, 0))
  const totalPrice = computed(() => items.value.reduce((sum, item) => sum + item.price * item.quantity, 0))

  const addToCart = (product) => {
    const existing = items.value.find(item => item.id === product.id)
    if (existing) {
      existing.quantity++
    } else {
      items.value.push({ ...product, quantity: 1 })
    }
    save()
  }

  const removeFromCart = (id) => {
    items.value = items.value.filter(item => item.id !== id)
    save()
  }

  const incrementQuantity = (id) => {
    const item = items.value.find(item => item.id === id)
    if (item) { item.quantity++; save() }
  }

  const decrementQuantity = (id) => {
    const item = items.value.find(item => item.id === id)
    if (item) {
      if (item.quantity > 1) { item.quantity--; save() }
      else { removeFromCart(id) }
    }
  }

  const clearCart = () => {
    items.value = []
    save()
  }

  const loadFromLocalStorage = () => {
    items.value = JSON.parse(localStorage.getItem('cart')) || []
  }

  return { items, totalCount, totalPrice, addToCart, removeFromCart, incrementQuantity, decrementQuantity, clearCart, loadFromLocalStorage }
})