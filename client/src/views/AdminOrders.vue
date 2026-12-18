<script setup>
import { useOrdersStore } from '../stores/orders'
import { ref, onMounted } from 'vue'

const ordersStore = useOrdersStore()
const statusFilter = ref('')

onMounted(() => {
  ordersStore.loadFromLocalStorage()
})

const statuses = [
  { value: '', label: 'Все статусы' },
  { value: 'new', label: 'Новые' },
  { value: 'processing', label: 'В работе' },
  { value: 'delivered', label: 'Доставлены' },
  { value: 'cancelled', label: 'Отменены' }
]

const filteredOrders = ref([])

const applyFilter = () => {
  filteredOrders.value = ordersStore.getOrdersByStatus(statusFilter.value)
}

onMounted(() => {
  applyFilter()
})

const getStatusText = (status) => {
  const map = { new: 'Новый', processing: 'В обработке', delivered: 'Доставлен', cancelled: 'Отменён' }
  return map[status] || status
}

const getStatusClass = (status) => `status-${status}`
</script>

<template>
  <div class="admin-page">
    <div class="container">
      <div class="page-header">
        <h2 class="page-title">Управление заказами</h2>
        <router-link to="/admin" class="btn btn-outline">← Назад</router-link>
      </div>

      <div class="filter-bar">
        <select v-model="statusFilter" @change="applyFilter" class="filter-select">
          <option v-for="s in statuses" :key="s.value" :value="s.value">{{ s.label }}</option>
        </select>
      </div>

      <div v-if="filteredOrders.length === 0" class="empty-state">
        Заказов не найдено
      </div>

      <div v-else class="orders-list">
        <router-link
          v-for="order in filteredOrders"
          :key="order.id"
          :to="`/admin/orders/${order.id}`"
          class="order-card"
        >
          <div class="order-header">
            <div class="order-number">Заказ {{ order.number }}</div>
            <div class="order-date">{{ order.date }}</div>
            <div class="order-status" :class="getStatusClass(order.status)">
              {{ getStatusText(order.status) }}
            </div>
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

          <div v-if="order.courier" class="order-courier">
            <strong>Курьер:</strong> {{ order.courier }}
          </div>
        </router-link>
      </div>
    </div>
  </div>
</template>

<style scoped>
.admin-page { padding: 40px 0; min-height: calc(100vh - 80px); }
.page-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; flex-wrap: wrap; gap: 15px; }
.page-title { margin-bottom: 0; font-size: 28px; }

.filter-bar { margin-bottom: 20px; }
.filter-select {
  padding: 10px 16px;
  border: 1px solid var(--border);
  border-radius: 10px;
  font-size: 14px;
  outline: none;
  cursor: pointer;
}
.filter-select:focus { border-color: var(--primary); }

.empty-state {
  text-align: center;
  padding: 60px 20px;
  background: var(--white);
  border-radius: 16px;
  color: var(--text-muted);
}

.orders-list { display: flex; flex-direction: column; gap: 16px; }

.order-card {
  background: var(--white);
  border-radius: 16px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  text-decoration: none;
  color: inherit;
  transition: transform 0.2s, box-shadow 0.2s;
  display: block;
}

.order-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.1);
}

.order-header {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 16px;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--border);
  flex-wrap: wrap;
}

.order-number { font-size: 16px; font-weight: 700; color: var(--primary); }
.order-date { font-size: 13px; color: var(--text-muted); margin-left: auto; }

.order-status {
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 600;
}

.status-new { background: #e3f2fd; color: #1976d2; }
.status-processing { background: #fff3e0; color: #f57c00; }
.status-delivered { background: #e8f5e9; color: #388e3c; }
.status-cancelled { background: #ffebee; color: #d32f2f; }

.order-items { display: flex; flex-direction: column; gap: 10px; margin-bottom: 16px; }

.order-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding-bottom: 8px;
  border-bottom: 1px solid #f0f0f0;
}

.order-item:last-child { border-bottom: none; }
.order-item-img { width: 50px; height: 50px; object-fit: cover; border-radius: 6px; }
.order-item-info { flex-grow: 1; display: flex; gap: 8px; align-items: center; }
.order-item-name { font-weight: 600; font-size: 14px; }
.order-item-qty { color: var(--text-muted); font-size: 13px; }
.order-item-price { font-weight: 700; font-size: 14px; min-width: 70px; text-align: right; }

.order-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 12px;
  border-top: 1px solid var(--border);
  flex-wrap: wrap;
  gap: 10px;
}

.order-address { font-size: 13px; color: var(--text-muted); flex-grow: 1; }
.order-total { font-size: 18px; font-weight: 700; color: var(--primary); }

.order-courier {
  margin-top: 12px;
  padding-top: 12px;
  border-top: 1px dashed var(--border);
  font-size: 13px;
  color: var(--text-main);
}

.order-courier strong { color: var(--primary); }

@media (max-width: 768px) {
  .order-header { gap: 8px; }
  .order-date { margin-left: 0; width: 100%; }
}
</style>