<script setup>
import { useOrdersStore } from '../stores/orders'
import { ref, computed, onMounted } from 'vue'

const ordersStore = useOrdersStore()
const selectedCourier = ref(ordersStore.couriers[0])

onMounted(() => {
  ordersStore.loadFromLocalStorage()
})

const courierOrders = computed(() => {
  return ordersStore.getOrdersByCourier(selectedCourier.value)
})

const newOrders = computed(() => {
  return courierOrders.value.filter(o => o.status === 'new')
})

const processingOrders = computed(() => {
  return courierOrders.value.filter(o => o.status === 'processing')
})

const deliveredOrders = computed(() => {
  return courierOrders.value.filter(o => o.status === 'delivered')
})

const handleAssign = (orderId) => {
  ordersStore.assignCourier(orderId, selectedCourier.value)
}

const handleDeliver = (orderId) => {
  ordersStore.markAsDelivered(orderId)
}
</script>

<template>
  <div class="courier-page">
    <div class="container">
      <h2 class="page-title">Кабинет курьера</h2>

      <div class="courier-selector">
        <label class="selector-label">Выберите курьера:</label>
        <select v-model="selectedCourier" class="selector-input">
          <option v-for="courier in ordersStore.couriers" :key="courier" :value="courier">
            {{ courier }}
          </option>
        </select>
      </div>

      <div v-if="ordersStore.orders.length === 0" class="empty-orders">
        <p>Заказов пока нет</p>
      </div>

      <div v-else>
        <h3 class="section-title">Новые заказы ({{ newOrders.length }})</h3>
        <div v-if="newOrders.length === 0" class="no-orders">Нет новых заказов</div>
        <div v-else class="orders-list">
          <div v-for="order in newOrders" :key="order.id" class="order-card">
            <div class="order-header">
              <div class="order-number">Заказ {{ order.number }}</div>
              <div class="order-date">{{ order.date }}</div>
            </div>

            <div class="order-items">
              <div v-for="item in order.items" :key="item.id" class="order-item">
                <img :src="item.image" :alt="item.name" class="order-item-img" />
                <div class="order-item-info">
                  <span class="order-item-name">{{ item.name }}</span>
                  <span class="order-item-qty">× {{ item.quantity }}</span>
                </div>
                <div class="order-item-price">{{ item.price * item.quantity }} ₽</div>
              </div>
            </div>

            <div class="order-footer">
              <div class="order-address">
                <strong>Адрес:</strong> {{ order.address }}
              </div>
              <div class="order-total">Итого: {{ order.totalPrice }} ₽</div>
            </div>

            <button @click="handleAssign(order.id)" class="btn btn-primary btn-full">
              Взять в работу
            </button>
          </div>
        </div>

        <h3 class="section-title">В работе ({{ processingOrders.length }})</h3>
        <div v-if="processingOrders.length === 0" class="no-orders">Нет заказов в работе</div>
        <div v-else class="orders-list">
          <div v-for="order in processingOrders" :key="order.id" class="order-card">
            <div class="order-header">
              <div class="order-number">Заказ {{ order.number }}</div>
              <div class="order-date">{{ order.date }}</div>
            </div>

            <div class="order-items">
              <div v-for="item in order.items" :key="item.id" class="order-item">
                <img :src="item.image" :alt="item.name" class="order-item-img" />
                <div class="order-item-info">
                  <span class="order-item-name">{{ item.name }}</span>
                  <span class="order-item-qty">× {{ item.quantity }}</span>
                </div>
                <div class="order-item-price">{{ item.price * item.quantity }} ₽</div>
              </div>
            </div>

            <div class="order-footer">
              <div class="order-address">
                <strong>Адрес:</strong> {{ order.address }}
              </div>
              <div class="order-total">Итого: {{ order.totalPrice }} ₽</div>
            </div>

            <button @click="handleDeliver(order.id)" class="btn btn-primary btn-full">
              Доставлен
            </button>
          </div>
        </div>

        <h3 class="section-title">Доставлено ({{ deliveredOrders.length }})</h3>
        <div v-if="deliveredOrders.length === 0" class="no-orders">Нет доставленных заказов</div>
        <div v-else class="orders-list">
          <div v-for="order in deliveredOrders" :key="order.id" class="order-card delivered">
            <div class="order-header">
              <div class="order-number">Заказ {{ order.number }}</div>
              <div class="order-date">{{ order.date }}</div>
              <div class="status-badge delivered">Доставлен</div>
            </div>

            <div class="order-items">
              <div v-for="item in order.items" :key="item.id" class="order-item">
                <img :src="item.image" :alt="item.name" class="order-item-img" />
                <div class="order-item-info">
                  <span class="order-item-name">{{ item.name }}</span>
                  <span class="order-item-qty">× {{ item.quantity }}</span>
                </div>
                <div class="order-item-price">{{ item.price * item.quantity }} ₽</div>
              </div>
            </div>

            <div class="order-footer">
              <div class="order-address">
                <strong>Адрес:</strong> {{ order.address }}
              </div>
              <div class="order-total">Итого: {{ order.totalPrice }} ₽</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.courier-page { padding: 40px 0; min-height: calc(100vh - 80px); }
.page-title { margin-bottom: 20px; font-size: 28px; }

.courier-selector {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 30px;
  padding: 16px 20px;
  background: var(--white);
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.selector-label {
  font-weight: 600;
  color: var(--text-main);
}

.selector-input {
  padding: 8px 14px;
  border: 1px solid var(--border);
  border-radius: 8px;
  font-size: 14px;
  outline: none;
  cursor: pointer;
}

.selector-input:focus {
  border-color: var(--primary);
}

.section-title { margin: 30px 0 20px; font-size: 22px; font-weight: 700; }
.no-orders { padding: 20px; background: var(--white); border-radius: 12px; color: var(--text-muted); margin-bottom: 20px; }

.empty-orders {
  text-align: center;
  padding: 60px 20px;
  background: var(--white);
  border-radius: 16px;
}

.empty-orders p { font-size: 18px; color: var(--text-muted); }

.orders-list { display: flex; flex-direction: column; gap: 20px; }

.order-card {
  background: var(--white);
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.order-card.delivered {
  opacity: 0.7;
}

.order-header {
  display: flex;
  align-items: center;
  gap: 20px;
  margin-bottom: 20px;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--border);
}

.order-number { font-size: 18px; font-weight: 700; color: var(--primary); }
.order-date { font-size: 14px; color: var(--text-muted); margin-left: auto; }

.status-badge {
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 13px;
  font-weight: 600;
}

.status-badge.delivered {
  background: #e8f5e9;
  color: #388e3c;
}

.order-items { display: flex; flex-direction: column; gap: 12px; margin-bottom: 20px; }

.order-item {
  display: flex;
  align-items: center;
  gap: 16px;
  padding-bottom: 12px;
  border-bottom: 1px solid #f0f0f0;
}

.order-item:last-child { border-bottom: none; }
.order-item-img { width: 60px; height: 60px; object-fit: cover; border-radius: 8px; }
.order-item-info { flex-grow: 1; display: flex; gap: 10px; align-items: center; }
.order-item-name { font-weight: 600; font-size: 15px; }
.order-item-qty { color: var(--text-muted); font-size: 14px; }
.order-item-price { font-weight: 700; font-size: 15px; min-width: 80px; text-align: right; }

.order-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 16px;
  border-top: 1px solid var(--border);
  margin-bottom: 20px;
}

.order-address { font-size: 14px; color: var(--text-muted); }
.order-total { font-size: 20px; font-weight: 700; color: var(--primary); }

.btn-full { width: 100%; padding: 14px; font-size: 16px; }

@media (max-width: 768px) {
  .order-header { flex-wrap: wrap; gap: 10px; }
  .order-date { margin-left: 0; width: 100%; }
  .order-footer { flex-direction: column; align-items: flex-start; gap: 10px; }
  .courier-selector { flex-direction: column; align-items: flex-start; }
}
</style>