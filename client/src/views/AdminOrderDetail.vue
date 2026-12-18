<script setup>
import { useOrdersStore } from '../stores/orders'
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()
const ordersStore = useOrdersStore()

const orderId = Number(route.params.id)
const order = ref(null)

const selectedCourier = ref('')
const showCancelModal = ref(false)
const cancelReason = ref('')
const message = ref('')
const messageType = ref('')

onMounted(() => {
  ordersStore.loadFromLocalStorage()
  order.value = ordersStore.orders.find(o => o.id === orderId)
  if (order.value && order.value.courier) {
    selectedCourier.value = order.value.courier
  }
})

const canChangeStatus = computed(() => {
  if (!order.value) return false
  return order.value.status !== 'delivered' && order.value.status !== 'cancelled'
})

const handleAssignCourier = () => {
  if (!selectedCourier.value) {
    showMessage('Выберите курьера', 'error')
    return
  }
  ordersStore.assignCourier(orderId, selectedCourier.value)
  order.value = ordersStore.orders.find(o => o.id === orderId)
  showMessage('Курьер назначен', 'success')
}

const handleChangeStatus = (newStatus) => {
  ordersStore.changeStatus(orderId, newStatus)
  order.value = ordersStore.orders.find(o => o.id === orderId)
  showMessage('Статус изменён', 'success')
}

const openCancel = () => {
  showCancelModal.value = true
  cancelReason.value = ''
}

const confirmCancel = () => {
  if (!cancelReason.value.trim()) {
    showMessage('Укажите причину отмены', 'error')
    return
  }
  ordersStore.cancelOrder(orderId, cancelReason.value)
  order.value = ordersStore.orders.find(o => o.id === orderId)
  showCancelModal.value = false
  showMessage('Заказ отменён', 'success')
}

const showMessage = (text, type) => {
  message.value = text
  messageType.value = type
  setTimeout(() => { message.value = '' }, 3000)
}

const getStatusText = (status) => {
  const map = { new: 'Новый', processing: 'В обработке', delivered: 'Доставлен', cancelled: 'Отменён' }
  return map[status] || status
}

const getStatusClass = (status) => `status-${status}`
</script>

<template>
  <div class="admin-page">
    <div class="container" v-if="order">
      <div class="page-header">
        <h2 class="page-title">Заказ {{ order.number }}</h2>
        <router-link to="/admin/orders" class="btn btn-outline">← Назад</router-link>
      </div>

      <div v-if="message" :class="['message', messageType]">{{ message }}</div>

      <div class="order-status-bar" :class="getStatusClass(order.status)">
        {{ getStatusText(order.status) }}
      </div>

      <div class="info-grid">
        <div class="info-card">
          <h3 class="card-title">Информация о заказе</h3>
          <div class="info-row">
            <span class="info-label">Дата:</span>
            <span>{{ order.date }}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Адрес:</span>
            <span>{{ order.address }}</span>
          </div>
          <div v-if="order.comment" class="info-row">
            <span class="info-label">Комментарий:</span>
            <span>{{ order.comment }}</span>
          </div>
          <div v-if="order.cancelReason" class="info-row cancel">
            <span class="info-label">Причина отмены:</span>
            <span>{{ order.cancelReason }}</span>
          </div>
          <div class="info-row total">
            <span class="info-label">Итого:</span>
            <span>{{ order.totalPrice }} ₽</span>
          </div>
        </div>

        <div class="info-card">
          <h3 class="card-title">Курьер</h3>
          <div class="courier-selector">
            <select v-model="selectedCourier" class="form-input">
              <option value="">Не назначен</option>
              <option v-for="c in ordersStore.couriers" :key="c" :value="c">{{ c }}</option>
            </select>
            <button @click="handleAssignCourier" class="btn btn-primary">Назначить</button>
          </div>
          <p v-if="order.courier" class="current-courier">
            Текущий курьер: <strong>{{ order.courier }}</strong>
          </p>
        </div>
      </div>

      <div class="info-card">
        <h3 class="card-title">Состав заказа</h3>
        <div class="order-items">
          <div v-for="item in order.items" :key="item.id" class="order-item">
            <img :src="item.image" :alt="item.name" class="order-item-img" />
            <div class="order-item-info">
              <span class="order-item-name">{{ item.name }}</span>
              <span class="order-item-desc">{{ item.description }}</span>
            </div>
            <div class="order-item-qty">× {{ item.quantity }}</div>
            <div class="order-item-price">{{ item.price * item.quantity }} ₽</div>
          </div>
        </div>
      </div>

      <div v-if="canChangeStatus" class="actions-card">
        <h3 class="card-title">Управление статусом</h3>
        <div class="status-actions">
          <button
            v-if="order.status !== 'processing'"
            @click="handleChangeStatus('processing')"
            class="btn btn-outline"
          >
            В обработку
          </button>
          <button
            v-if="order.status !== 'delivered'"
            @click="handleChangeStatus('delivered')"
            class="btn btn-primary"
          >
            Доставлен
          </button>
          <button
            v-if="order.status !== 'cancelled'"
            @click="openCancel"
            class="btn btn-danger"
          >
            Отменить заказ
          </button>
        </div>
      </div>

      <div v-if="showCancelModal" class="modal-overlay" @click.self="showCancelModal = false">
        <div class="modal">
          <h3 class="modal-title">Отмена заказа</h3>
          <p class="modal-warning">Вы уверены? Укажите причину отмены:</p>
          <textarea v-model="cancelReason" class="form-input" rows="4" placeholder="Причина..."></textarea>
          <div class="modal-actions">
            <button @click="showCancelModal = false" class="btn btn-outline">Отмена</button>
            <button @click="confirmCancel" class="btn btn-danger">Подтвердить отмену</button>
          </div>
        </div>
      </div>
    </div>

    <div v-else class="container">
      <p>Заказ не найден</p>
      <router-link to="/admin/orders" class="btn btn-primary">Назад к заказам</router-link>
    </div>
  </div>
</template>

<style scoped>
.admin-page { padding: 40px 0; min-height: calc(100vh - 80px); }
.page-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; flex-wrap: wrap; gap: 15px; }
.page-title { margin-bottom: 0; font-size: 28px; }

.message {
  padding: 12px 20px;
  border-radius: 10px;
  margin-bottom: 20px;
  font-weight: 600;
}
.message.success { background: #e8f5e9; color: #388e3c; }
.message.error { background: #ffebee; color: #d32f2f; }

.order-status-bar {
  display: inline-block;
  padding: 8px 20px;
  border-radius: 20px;
  font-weight: 700;
  font-size: 14px;
  margin-bottom: 24px;
}
.status-new { background: #e3f2fd; color: #1976d2; }
.status-processing { background: #fff3e0; color: #f57c00; }
.status-delivered { background: #e8f5e9; color: #388e3c; }
.status-cancelled { background: #ffebee; color: #d32f2f; }

.info-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  margin-bottom: 20px;
}

.info-card {
  background: var(--white);
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  margin-bottom: 20px;
}

.card-title {
  font-size: 18px;
  font-weight: 700;
  margin-bottom: 16px;
}

.info-row {
  display: flex;
  justify-content: space-between;
  padding: 8px 0;
  border-bottom: 1px solid var(--border);
  font-size: 14px;
}
.info-row:last-child { border-bottom: none; }
.info-label { color: var(--text-muted); font-weight: 600; }
.info-row.total { font-weight: 700; font-size: 16px; }
.info-row.cancel { color: #d32f2f; }

.courier-selector {
  display: flex;
  gap: 10px;
  margin-bottom: 12px;
}
.courier-selector .form-input { flex-grow: 1; }

.current-courier {
  font-size: 14px;
  color: var(--text-muted);
}
.current-courier strong { color: var(--primary); }

.order-items { display: flex; flex-direction: column; gap: 12px; }

.order-item {
  display: flex;
  align-items: center;
  gap: 16px;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--border);
}
.order-item:last-child { border-bottom: none; }
.order-item-img { width: 60px; height: 60px; object-fit: cover; border-radius: 8px; }
.order-item-info { flex-grow: 1; display: flex; flex-direction: column; }
.order-item-name { font-weight: 600; font-size: 15px; }
.order-item-desc { font-size: 12px; color: var(--text-muted); }
.order-item-qty { color: var(--text-muted); font-size: 14px; min-width: 50px; }
.order-item-price { font-weight: 700; font-size: 15px; min-width: 80px; text-align: right; }

.actions-card {
  background: var(--white);
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.status-actions {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.btn-danger {
  background: #d32f2f;
  color: white;
  padding: 10px 20px;
  border-radius: 10px;
  border: none;
  cursor: pointer;
  font-weight: 600;
}
.btn-danger:hover { background: #b71c1c; }

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 20px;
}

.modal {
  background: var(--white);
  border-radius: 16px;
  padding: 30px;
  max-width: 500px;
  width: 100%;
}

.modal-title { margin-bottom: 16px; font-size: 22px; }
.modal-warning { color: var(--text-muted); margin-bottom: 16px; }

.form-input {
  width: 100%;
  padding: 10px 14px;
  border: 1px solid var(--border);
  border-radius: 8px;
  font-size: 14px;
  outline: none;
  font-family: inherit;
}
.form-input:focus { border-color: var(--primary); }

.modal-actions {
  display: flex;
  gap: 10px;
  justify-content: flex-end;
  margin-top: 20px;
}

@media (max-width: 768px) {
  .info-grid { grid-template-columns: 1fr; }
  .courier-selector { flex-direction: column; }
}
</style>