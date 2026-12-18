import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useProductsStore = defineStore('products', () => {
  const products = ref([
    {
      id: 1,
      name: 'Пепперони',
      description: 'Острая пепперони, много сыра',
      price: 450,
      image: 'https://i.pinimg.com/1200x/c6/f0/64/c6f064ed1e92e2e864672f396b7fd8a7.jpg',
      isActive: true,
      isHit: true
    },
    {
      id: 2,
      name: 'Чизбургер',
      description: 'Сочная котлета с сыром чеддер',
      price: 320,
      image: 'https://i.pinimg.com/736x/c9/c5/01/c9c5013a47c78dde12d22a8659cdb945.jpg',
      isActive: true,
      isHit: false
    },
    {
      id: 3,
      name: 'Роллы Филадельфия',
      description: 'Лосось, сливочный сыр, огурец',
      price: 590,
      image: 'https://i.pinimg.com/1200x/e6/ce/7a/e6ce7a51ea8b755c56d12e37a72e9cc5.jpg',
      isActive: true,
      isHit: true
    },
    {
      id: 4,
      name: 'Паста Карбонара',
      description: 'Спагетти с беконом и пармезаном',
      price: 410,
      image: 'https://i.pinimg.com/736x/d1/77/2c/d1772c1976fb587d0994ff3e7b9556fa.jpg',
      isActive: true,
      isHit: false
    },
    {
      id: 5,
      name: 'Салат Цезарь',
      description: 'Курица, романо, соус цезарь',
      price: 380,
      image: 'https://i.pinimg.com/736x/17/47/6a/17476af2142ef3622cea7d387a0c329c.jpg',
      isActive: true,
      isHit: false
    },
    {
      id: 6,
      name: 'Чизкейк',
      description: 'Сливочный десерт с ягодами',
      price: 290,
      image: 'https://i.pinimg.com/736x/91/c7/32/91c732154ff948e08e4cc8e027f6942c.jpg',
      isActive: true,
      isHit: true
    }
  ])

  const searchQuery = ref('')

  const filteredProducts = computed(() => {
    const query = searchQuery.value.toLowerCase().trim()
    if (!query) return products.value
    return products.value.filter(p =>
      p.name.toLowerCase().includes(query) ||
      p.description.toLowerCase().includes(query)
    )
  })

  const addProduct = (product) => {
    const newId = products.value.length > 0
      ? Math.max(...products.value.map(p => p.id)) + 1
      : 1
    products.value.push({ ...product, id: newId })
    saveToLocalStorage()
  }

  const updateProduct = (updatedProduct) => {
    const index = products.value.findIndex(p => p.id === updatedProduct.id)
    if (index !== -1) {
      products.value[index] = { ...products.value[index], ...updatedProduct }
      saveToLocalStorage()
    }
  }

  const deleteProduct = (id) => {
    products.value = products.value.filter(p => p.id !== id)
    saveToLocalStorage()
  }

  const toggleActive = (id) => {
    const product = products.value.find(p => p.id === id)
    if (product) {
      product.isActive = !product.isActive
      saveToLocalStorage()
    }
  }

  const saveToLocalStorage = () => {
    localStorage.setItem('products', JSON.stringify(products.value))
  }

  const loadFromLocalStorage = () => {
    const saved = localStorage.getItem('products')
    if (saved) products.value = JSON.parse(saved)
  }

  return {
    products,
    searchQuery,
    filteredProducts,
    addProduct,
    updateProduct,
    deleteProduct,
    toggleActive,
    loadFromLocalStorage
  }
})