<script setup>
import { computed } from 'vue'
import { useCartStore } from '../stores/cart'
import { useSearchStore } from '../stores/search'

const cartStore = useCartStore()
const searchStore = useSearchStore()

const products = [
  {
    id: 1,
    name: 'Пепперони',
    description: 'Острая пепперони, много сыра и томатный соус',
    price: 450,
    image: 'https://i.pinimg.com/1200x/c6/f0/64/c6f064ed1e92e2e864672f396b7fd8a7.jpg'
  },
  {
    id: 2,
    name: 'Чизбургер',
    description: 'Сочная котлета из говядины с сыром чеддер',
    price: 320,
    image: 'https://i.pinimg.com/736x/c9/c5/01/c9c5013a47c78dde12d22a8659cdb945.jpg'
  },
  {
    id: 3,
    name: 'Роллы Филадельфия',
    description: 'Лосось, сливочный сыр и огурец в рисе',
    price: 590,
    image: 'https://i.pinimg.com/1200x/e6/ce/7a/e6ce7a51ea8b755c56d12e37a72e9cc5.jpg'
  },
  {
    id: 4,
    name: 'Паста Карбонара',
    description: 'Спагетти с беконом, яйцом и пармезаном',
    price: 410,
    image: 'https://i.pinimg.com/736x/d1/77/2c/d1772c1976fb587d0994ff3e7b9556fa.jpg'
  },
  {
    id: 5,
    name: 'Салат Цезарь',
    description: 'Курица, романо, сухарики и соус цезарь',
    price: 380,
    image: 'https://i.pinimg.com/736x/17/47/6a/17476af2142ef3622cea7d387a0c329c.jpg'
  },
  {
    id: 6,
    name: 'Чизкейк',
    description: 'Нежный сливочный десерт с ягодным соусом',
    price: 290,
    image: 'https://i.pinimg.com/736x/91/c7/32/91c732154ff948e08e4cc8e027f6942c.jpg'
  }
]

const filteredProducts = computed(() => {
  const query = searchStore.query.toLowerCase().trim()
  if (!query) return products
  
  return products.filter(product => 
    product.name.toLowerCase().includes(query) ||
    product.description.toLowerCase().includes(query)
  )
})

const handleAddToCart = (product) => {
  cartStore.addToCart(product)
  alert(`${product.name} добавлен в корзину!`)
}
</script>

<template>
  <main class="main">
    <div class="container">
      <h2 class="page-title">Популярные блюда</h2>

      <div v-if="filteredProducts.length === 0" class="empty-results">
        <p>По запросу "{{ searchStore.query }}" ничего не найдено</p>
      </div>

      <div v-else class="catalog-grid">
        <div class="product-card" v-for="product in filteredProducts" :key="product.id">
          <img :src="product.image" :alt="product.name" class="product-img" />
          <div class="product-info">
            <h3>{{ product.name }}</h3>
            <p class="product-desc">{{ product.description }}</p>
            <div class="product-bottom">
              <span class="product-price">{{ product.price }} ₽</span>
              <button @click="handleAddToCart(product)" class="btn btn-primary btn-add">
                В корзину
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </main>
</template>

<style scoped>
.main {
  padding: 40px 0;
}

.page-title {
  margin-bottom: 30px;
  font-size: 28px;
}

.empty-results {
  text-align: center;
  padding: 60px 20px;
  background: var(--white);
  border-radius: 16px;
  color: var(--text-muted);
  font-size: 18px;
}

.catalog-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 25px;
}

.product-card {
  background: var(--white);
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
  transition: 0.3s;
  display: flex;
  flex-direction: column;
}

.product-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
}

.product-img {
  width: 100%;
  height: 160px;
  object-fit: cover;
  background: #f1f1f1;
}

.product-info {
  padding: 20px;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
}

.product-info h3 {
  margin-bottom: 8px;
  font-size: 18px;
}

.product-desc {
  color: var(--text-muted);
  font-size: 14px;
  margin-bottom: 20px;
  flex-grow: 1;
}

.product-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: auto;
}

.product-price {
  font-size: 20px;
  font-weight: bold;
}

.btn-add {
  padding: 8px 16px;
  font-size: 14px;
}
</style>