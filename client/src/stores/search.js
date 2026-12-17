import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useSearchStore = defineStore('search', () => {
  const query = ref('')

  const clearSearch = () => {
    query.value = ''
  }

  return { query, clearSearch }
})