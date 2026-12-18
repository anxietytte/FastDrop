<script setup>
import { useCartStore } from '../stores/cart'
import { useOrdersStore } from '../stores/orders'
import { useRouter } from 'vue-router'
import { ref, onMounted } from 'vue'

const cartStore = useCartStore()
const ordersStore = useOrdersStore()
const router = useRouter()

const comment = ref('')
const address = ref('')
const showSuccess = ref(false)
const lastOrderNumber = ref('')

onMounted(() => {
  ordersStore.loadFromLocalStorage()
})

const handleCheckout = () => {
  if (!address.value) {
    alert('Укажите адрес доставки')
    return
  }

  const order = ordersStore.createOrder(
    cartStore.items,
    cartStore.totalPrice,
    address.value,
    comment.value
  )

  lastOrderNumber.value = order.number
  showSuccess.value = true

  cartStore.clearCart()
  address.value = ''
  comment.value = ''

  setTimeout(() => {
    showSuccess.value = false
    router.push('/orders')
  }, 2500)
}
</script>

<template>
  <div class="cart-page">
    <div class="container">
      <h2 class="page-title">Корзина</h2>

      <div v-if="showSuccess" class="success-message">
        <div class="success-icon">✓</div>
        <h3>Заказ оформлен!</h3>
        <p>Номер заказа: <strong>{{ lastOrderNumber }}</strong></p>
        <p class="success-sub">Переходим к списку заказов...</p>
      </div>

      <div v-else-if="cartStore.items.length === 0" class="empty-cart">
        <p>Корзина пуста</p>
        <router-link to="/" class="btn btn-primary">Перейти в каталог</router-link>
      </div>

      <div v-else class="cart-content">
        <div class="cart-items">
          <div v-for="item in cartStore.items" :key="item.id" class="cart-item">
            <img :src="item.image" :alt="item.name" class="cart-item-img" />
            <div class="cart-item-info">
              <h3>{{ item.name }}</h3>
              <p class="cart-item-price">{{ item.price }} ₽</p>
            </div>
            <div class="cart-item-controls">
              <button @click="cartStore.decrementQuantity(item.id)" class="btn btn-small">-</button>
              <span class="quantity">{{ item.quantity }}</span>
              <button @click="cartStore.incrementQuantity(item.id)" class="btn btn-small">+</button>
            </div>
            <div class="cart-item-total">
              {{ item.price * item.quantity }} ₽
            </div>
            <button @click="cartStore.removeFromCart(item.id)" class="btn btn-remove">✕</button>
          </div>
        </div>

        <div class="cart-summary">
          <div class="summary-row">
            <span>Итого:</span>
            <span class="total-price">{{ cartStore.totalPrice }} ₽</span>
          </div>

          <div class="form-group">
            <label class="form-label">Адрес доставки</label>
            <input type="text" v-model="address" class="form-input" placeholder="ул. Примерная, д. 1" />
          </div>

          <div class="form-group">
            <label class="form-label">Комментарий</label>
            <textarea v-model="comment" class="form-input" rows="3" placeholder="Не звонить в дверь"></textarea>
          </div>

          <button @click="handleCheckout" class="btn btn-primary btn-full">Оформить заказ</button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.cart-page { padding: 40px 0; min-height: calc(100vh - 80px); }
.page-title { margin-bottom: 30px; font-size: 28px; }

.success-message {
  text-align: center;
  padding: 60px 20px;
  background: var(--white);
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
}

.success-icon {
  width: 80px;
  height: 80px;
  background: #4caf50;
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 48px;
  margin: 0 auto 20px;
}

.success-message h3 { font-size: 24px; margin-bottom: 10px; }
.success-message p { font-size: 18px; color: var(--text-muted); margin-bottom: 10px; }
.success-message strong { color: var(--primary); font-size: 24px; }
.success-sub { font-size: 14px !important; margin-top: 20px; }

.empty-cart {
  text-align: center;
  padding: 60px 20px;
  background: var(--white);
  border-radius: 16px;
}

.empty-cart p { font-size: 18px; color: var(--text-muted); margin-bottom: 20px; }

.cart-content { display: grid; grid-template-columns: 2fr 1fr; gap: 30px; }

.cart-items { background: var(--white); border-radius: 16px; padding: 20px; }

.cart-item {
  display: grid;
  grid-template-columns: 80px 1fr auto auto auto;
  gap: 20px;
  align-items: center;
  padding: 20px 0;
  border-bottom: 1px solid var(--border);
}

.cart-item:last-child { border-bottom: none; }
.cart-item-img { width: 80px; height: 80px; object-fit: cover; border-radius: 8px; }
.cart-item-info h3 { margin-bottom: 5px; font-size: 16px; }
.cart-item-price { color: var(--text-muted); font-size: 14px; }
.cart-item-controls { display: flex; align-items: center; gap: 10px; }

.btn-small { padding: 5px 12px; font-size: 16px; min-width: 35px; }
.quantity { font-weight: bold; min-width: 20px; text-align: center; }
.cart-item-total { font-weight: bold; font-size: 18px; min-width: 80px; text-align: right; }

.btn-remove { background: #fee; color: #c00; padding: 8px 12px; border-radius: 8px; }
.btn-remove:hover { background: #fcc; }

.cart-summary {
  background: var(--white);
  border-radius: 16px;
  padding: 30px;
  height: fit-content;
  position: sticky;
  top: 100px;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  font-size: 20px;
  font-weight: bold;
}

.total-price { color: var(--primary); font-size: 24px; }

.form-group { margin-bottom: 20px; }
.form-label { display: block; margin-bottom: 8px; font-weight: 600; }

.form-input {
  width: 100%;
  padding: 12px;
  border: 1px solid var(--border);
  border-radius: 8px;
  font-size: 14px;
  outline: none;
  font-family: inherit;
}

.form-input:focus { border-color: var(--primary); }

.btn-full { width: 100%; padding: 14px; font-size: 16px; }

@media (max-width: 768px) {
  .cart-content { grid-template-columns: 1fr; }
}
</style>