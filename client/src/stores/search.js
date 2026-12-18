import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useSearchStore = defineStore('search', () => {
  const query = ref('')
  const minPrice = ref(0)
  const maxPrice = ref(1000)

  const clearSearch = () => {
    query.value = ''
    minPrice.value = 0
    maxPrice.value = 1000
  }

  return { query, minPrice, maxPrice, clearSearch }
})