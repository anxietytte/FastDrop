import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useProductsStore = defineStore('products', () => {
  const defaultProducts = [
    { id: 1, title: 'Пепперони', description: 'Острая пепперони, много сыра', price: 450, image_url: 'https://i.pinimg.com/1200x/c6/f0/64/c6f064ed1e92e2e864672f396b7fd8a7.jpg', is_active: true, is_hit: true },
    { id: 2, title: 'Чизбургер', description: 'Сочная котлета с сыром чеддер', price: 320, image_url: 'https://i.pinimg.com/736x/c9/c5/01/c9c5013a47c78dde12d22a8659cdb945.jpg', is_active: true, is_hit: false },
    { id: 3, title: 'Роллы Филадельфия', description: 'Лосось, сливочный сыр, огурец', price: 590, image_url: 'https://i.pinimg.com/1200x/e6/ce/7a/e6ce7a51ea8b755c56d12e37a72e9cc5.jpg', is_active: true, is_hit: true },
    { id: 4, title: 'Паста Карбонара', description: 'Спагетти с беконом и пармезаном', price: 410, image_url: 'https://i.pinimg.com/736x/d1/77/2c/d1772c1976fb587d0994ff3e7b9556fa.jpg', is_active: true, is_hit: false },
    { id: 5, title: 'Салат Цезарь', description: 'Курица, романо, соус цезарь', price: 380, image_url: 'https://i.pinimg.com/736x/17/47/6a/17476af2142ef3622cea7d387a0c329c.jpg', is_active: true, is_hit: false },
    { id: 6, title: 'Чизкейк', description: 'Сливочный десерт с ягодами', price: 290, image_url: 'https://i.pinimg.com/736x/91/c7/32/91c732154ff948e08e4cc8e027f6942c.jpg', is_active: true, is_hit: true }
  ]

  const products = ref(JSON.parse(localStorage.getItem('products')) || defaultProducts)
  const searchQuery = ref('')
  const minPrice = ref(0)
  const maxPrice = ref(10000)

  const filteredProducts = computed(() => products.value.filter(p => {
    const q = searchQuery.value.toLowerCase()
    const s = !q || p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
    return s && p.price >= minPrice.value && p.price <= maxPrice.value
  }))

  const save = () => localStorage.setItem('products', JSON.stringify(products.value))

  const loadProducts = () => {
    products.value = JSON.parse(localStorage.getItem('products')) || defaultProducts
  }

  const createProduct = (p) => {
    const id = products.value.length ? Math.max(...products.value.map(x => x.id)) + 1 : 1
    products.value.push({ ...p, id })
    save()
  }

  const updateProduct = (p) => {
    const i = products.value.findIndex(x => x.id === p.id)
    if (i !== -1) { products.value[i] = { ...products.value[i], ...p }; save() }
  }

  const deleteProduct = (id) => {
    products.value = products.value.filter(p => p.id !== id)
    save()
  }

  return { products, searchQuery, minPrice, maxPrice, filteredProducts, loadProducts, createProduct, updateProduct, deleteProduct }
})