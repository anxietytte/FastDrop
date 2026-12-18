<script setup>
import { useOrdersStore } from '../stores/orders'
import { ref, computed, onMounted } from 'vue'

const ordersStore = useOrdersStore()
const selectedCourier = ref(ordersStore.couriers[0])
onMounted(() => ordersStore.loadOrders())

const courierOrders = computed(() => ordersStore.orders.filter(o => o.courier_name === selectedCourier.value))
const assignedOrders = computed(() => courierOrders.value.filter(o => o.status === 'assigned'))
const inProgressOrders = computed(() => courierOrders.value.filter(o => o.status === 'in_progress'))
const deliveredOrders = computed(() => courierOrders.value.filter(o => o.status === 'delivered'))

const handleStart = (id) => ordersStore.changeStatus(id, 'in_progress')
const handleDeliver = (id) => ordersStore.markAsDelivered(id)
</script>

<template>
  <div class="courier-page">
    <div class="container">
      <h2 class="page-title">Кабинет курьера</h2>
      <div class="courier-selector">
        <label class="selector-label">Курьер:</label>
        <select v-model="selectedCourier" class="selector-input">
          <option v-for="c in ordersStore.couriers" :key="c" :value="c">{{ c }}</option>
        </select>
      </div>
      <div v-if="ordersStore.orders.length === 0" class="empty-orders"><p>Заказов пока нет</p></div>
      <div v-else>
        <h3 class="section-title">Назначено ({{ assignedOrders.length }})</h3>
        <div v-if="assignedOrders.length === 0" class="no-orders">Нет назначенных заказов</div>
        <div v-else class="orders-list">
          <div v-for="order in assignedOrders" :key="order.id" class="order-card">
            <div class="order-header"><div class="order-number">Заказ {{ order.number }}</div><div class="order-date">{{ order.created_at }}</div></div>
            <div class="order-address"><strong>Адрес:</strong> {{ order.delivery_address }}</div>
            <div class="order-total">Итого: {{ order.total }} ₽</div>
            <button @click="handleStart(order.id)" class="btn btn-primary btn-full">Взять в работу</button>
          </div>
        </div>
        <h3 class="section-title">В работе ({{ inProgressOrders.length }})</h3>
        <div v-if="inProgressOrders.length === 0" class="no-orders">Нет заказов в работе</div>
        <div v-else class="orders-list">
          <div v-for="order in inProgressOrders" :key="order.id" class="order-card">
            <div class="order-header"><div class="order-number">Заказ {{ order.number }}</div><div class="order-date">{{ order.created_at }}</div></div>
            <div class="order-address"><strong>Адрес:</strong> {{ order.delivery_address }}</div>
            <div class="order-total">Итого: {{ order.total }} ₽</div>
            <button @click="handleDeliver(order.id)" class="btn btn-primary btn-full">Доставлен</button>
          </div>
        </div>
        <h3 class="section-title">Доставлено ({{ deliveredOrders.length }})</h3>
        <div v-if="deliveredOrders.length === 0" class="no-orders">Нет доставленных заказов</div>
        <div v-else class="orders-list">
          <div v-for="order in deliveredOrders" :key="order.id" class="order-card delivered">
            <div class="order-header"><div class="order-number">Заказ {{ order.number }}</div><div class="order-date">{{ order.created_at }}</div></div>
            <div class="order-address"><strong>Адрес:</strong> {{ order.delivery_address }}</div>
            <div class="order-total">Итого: {{ order.total }} ₽</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.courier-page { padding: 40px 0; min-height: calc(100vh - 80px); }
.page-title { margin-bottom: 20px; font-size: 28px; }
.courier-selector { display: flex; align-items: center; gap: 12px; margin-bottom: 30px; padding: 16px 20px; background: var(--white); border-radius: 12px; box-shadow: 0 2px 8px rgba(0,0,0,0.06); }
.selector-label { font-weight: 600; }
.selector-input { padding: 8px 14px; border: 1px solid var(--border); border-radius: 8px; font-size: 14px; outline: none; cursor: pointer; }
.section-title { margin: 30px 0 20px; font-size: 22px; font-weight: 700; }
.no-orders { padding: 20px; background: var(--white); border-radius: 12px; color: var(--text-muted); margin-bottom: 20px; }
.empty-orders { text-align: center; padding: 60px 20px; background: var(--white); border-radius: 16px; }
.empty-orders p { font-size: 18px; color: var(--text-muted); }
.orders-list { display: flex; flex-direction: column; gap: 20px; }
.order-card { background: var(--white); border-radius: 16px; padding: 24px; box-shadow: 0 2px 8px rgba(0,0,0,0.06); }
.order-card.delivered { opacity: 0.7; }
.order-header { display: flex; align-items: center; gap: 20px; margin-bottom: 16px; padding-bottom: 12px; border-bottom: 1px solid var(--border); }
.order-number { font-size: 18px; font-weight: 700; color: var(--primary); }
.order-date { font-size: 14px; color: var(--text-muted); margin-left: auto; }
.order-address { font-size: 14px; color: var(--text-muted); margin-bottom: 12px; }
.order-total { font-size: 18px; font-weight: 700; color: var(--primary); margin-bottom: 16px; }
.btn-full { width: 100%; padding: 14px; font-size: 16px; }
@media (max-width: 768px) { .order-header { flex-wrap: wrap; gap: 10px; } .order-date { margin-left: 0; width: 100%; } .courier-selector { flex-direction: column; align-items: flex-start; } }
</style>