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
    description: 'Острая пепперони, много сыра',
    price: 450,
    image: 'https://i.pinimg.com/1200x/c6/f0/64/c6f064ed1e92e2e864672f396b7fd8a7.jpg',
    isHit: true
  },
  {
    id: 2,
    name: 'Чизбургер',
    description: 'Сочная котлета с сыром чеддер',
    price: 320,
    image: 'https://i.pinimg.com/736x/c9/c5/01/c9c5013a47c78dde12d22a8659cdb945.jpg',
    isHit: false
  },
  {
    id: 3,
    name: 'Роллы Филадельфия',
    description: 'Лосось, сливочный сыр, огурец',
    price: 590,
    image: 'https://i.pinimg.com/1200x/e6/ce/7a/e6ce7a51ea8b755c56d12e37a72e9cc5.jpg',
    isHit: true
  },
  {
    id: 4,
    name: 'Паста Карбонара',
    description: 'Спагетти с беконом и пармезаном',
    price: 410,
    image: 'https://i.pinimg.com/736x/d1/77/2c/d1772c1976fb587d0994ff3e7b9556fa.jpg',
    isHit: false
  },
  {
    id: 5,
    name: 'Салат Цезарь',
    description: 'Курица, романо, соус цезарь',
    price: 380,
    image: 'https://i.pinimg.com/736x/17/47/6a/17476af2142ef3622cea7d387a0c329c.jpg',
    isHit: false
  },
  {
    id: 6,
    name: 'Чизкейк',
    description: 'Сливочный десерт с ягодами',
    price: 290,
    image: 'https://i.pinimg.com/736x/91/c7/32/91c732154ff948e08e4cc8e027f6942c.jpg',
    isHit: true
  }
]

const filteredProducts = computed(() => {
  const query = searchStore.query.toLowerCase().trim()
  const minPrice = searchStore.minPrice
  const maxPrice = searchStore.maxPrice
  
  return products.filter(product => {
    const matchesSearch = !query || 
      product.name.toLowerCase().includes(query) ||
      product.description.toLowerCase().includes(query)
    
    const matchesPrice = product.price >= minPrice && product.price <= maxPrice
    
    return matchesSearch && matchesPrice
  })
})

const leftProducts = computed(() => {
  const filtered = filteredProducts.value
  return filtered.filter((_, index) => index % 2 === 0)
})

const rightProducts = computed(() => {
  const filtered = filteredProducts.value
  return filtered.filter((_, index) => index % 2 !== 0)
})

const handleAddToCart = (product) => {
  cartStore.addToCart(product)
}
</script>

<template>
  <main class="main">
    <div class="container">

      <div class="filter-bar">
        <div class="filter-group">
          <label class="filter-label">Цена от</label>
          <input 
            type="number" 
            v-model.number="searchStore.minPrice" 
            class="filter-input"
            min="0"
            placeholder="0"
          />
        </div>
        <div class="filter-group">
          <label class="filter-label">Цена до</label>
          <input 
            type="number" 
            v-model.number="searchStore.maxPrice" 
            class="filter-input"
            min="0"
            placeholder="1000"
          />
        </div>
        <button @click="searchStore.clearSearch" class="btn btn-outline filter-reset">
          Сбросить
        </button>
      </div>

      <div v-if="filteredProducts.length === 0" class="empty-results">
        <p>Ничего не найдено</p>
      </div>

      <div v-else class="three-column-layout">
        <div class="products-column">
          <div class="product-card" v-for="product in leftProducts" :key="product.id">
            <div v-if="product.isHit" class="badge">Хит</div>
            <img :src="product.image" :alt="product.name" class="product-img" />
            <div class="product-info">
              <h3>{{ product.name }}</h3>
              <p class="product-desc">{{ product.description }}</p>
              <div class="product-bottom">
                <span class="product-price">{{ product.price }} ₽</span>
              </div>
              <button @click="handleAddToCart(product)" class="btn btn-primary btn-add">
                В корзину
              </button>
            </div>
          </div>
        </div>

        <div class="info-column">
          <div class="info-block sticky-block">
            <div class="vertical-logo">
              <span>F</span>
              <span>a</span>
              <span>s</span>
              <span>t</span>
              <span class="accent">D</span>
              <span class="accent">r</span>
              <span class="accent">o</span>
              <span class="accent">p</span>
            </div>
            <p class="tagline">Доставка еды за 30 минут</p>
            <p class="free-delivery">Бесплатно от 1000 ₽</p>
          </div>
        </div>

        <div class="products-column">
          <div class="product-card" v-for="product in rightProducts" :key="product.id">
            <div v-if="product.isHit" class="badge">Хит</div>
            <img :src="product.image" :alt="product.name" class="product-img" />
            <div class="product-info">
              <h3>{{ product.name }}</h3>
              <p class="product-desc">{{ product.description }}</p>
              <div class="product-bottom">
                <span class="product-price">{{ product.price }} ₽</span>
              </div>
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

.container {
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 60px;
}

.page-title {
  margin-bottom: 20px;
  font-size: 28px;
  font-weight: 700;
}

.filter-bar {
  display: flex;
  gap: 16px;
  margin-bottom: 30px;
  align-items: flex-end;
}

.filter-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.filter-label {
  font-size: 13px;
  font-weight: 600;
  color: var(--text-muted);
}

.filter-input {
  width: 120px;
  padding: 10px 14px;
  border: 1px solid var(--border);
  border-radius: 10px;
  font-size: 14px;
  outline: none;
}

.filter-input:focus {
  border-color: var(--primary);
}

.filter-reset {
  padding: 10px 18px;
  font-size: 13px;
  height: fit-content;
}

.empty-results {
  text-align: center;
  padding: 60px 20px;
  background: var(--white);
  border-radius: 16px;
  color: var(--text-muted);
}

.three-column-layout {
  display: grid;
  grid-template-columns: 1fr 240px 1fr;
  gap: 20px;
  align-items: stretch;
}

.products-column {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.info-column {
  position: relative;
}

.sticky-block {
  position: sticky;
  top: 100px;
  background: linear-gradient(135deg, #ff6b00 0%, #ff8c00 100%);
  border-radius: 16px;
  padding: 24px 16px;
  box-shadow: 0 8px 24px rgba(255, 107, 0, 0.3);
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
  height: 100%;
}

.vertical-logo {
  display: flex;
  flex-direction: column;
  align-items: center;
  line-height: 1;
  gap: 1px;
}

.vertical-logo span {
  font-size: 40px;
  font-weight: 900;
  color: white;
  letter-spacing: -1px;
}

.vertical-logo span.accent {
  color: #fff3e0;
}

.tagline {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.95);
  line-height: 1.4;
  margin: 0;
}

.free-delivery {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.85);
  margin: 0;
  padding-top: 12px;
  border-top: 1px solid rgba(255, 255, 255, 0.25);
}

.product-card {
  background: var(--white);
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  transition: transform 0.2s;
  position: relative;
  text-align: center;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.product-card:hover {
  transform: translateY(-3px);
}

.badge {
  position: absolute;
  top: 8px;
  left: 8px;
  background: var(--primary);
  color: white;
  padding: 3px 8px;
  border-radius: 10px;
  font-size: 10px;
  font-weight: 600;
  z-index: 2;
}

.product-img {
  width: 100%;
  height: 110px;
  object-fit: cover;
  flex-shrink: 0;
}

.product-info {
  padding: 10px;
  text-align: center;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
}

.product-info h3 {
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 4px;
}

.product-desc {
  color: var(--text-muted);
  font-size: 11px;
  margin-bottom: 8px;
  line-height: 1.3;
  flex-grow: 1;
}

.product-bottom {
  margin-bottom: 8px;
}

.product-price {
  font-size: 16px;
  font-weight: 700;
}

.btn-add {
  padding: 6px 12px;
  font-size: 12px;
  width: 100%;
  margin-top: auto;
}

@media (max-width: 768px) {
  .container {
    padding: 0 20px;
  }
  
  .filter-bar {
    flex-wrap: wrap;
  }
  
  .three-column-layout {
    grid-template-columns: 1fr;
  }
  
  .products-column {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
    gap: 12px;
  }
  
  .sticky-block {
    position: static;
    flex-direction: row;
    flex-wrap: wrap;
    padding: 16px;
    gap: 12px;
    height: auto;
  }
  
  .vertical-logo {
    flex-direction: row;
    gap: 0;
  }
  
  .vertical-logo span {
    font-size: 28px;
  }
  
  .tagline,
  .free-delivery {
    width: 100%;
  }
}
</style>