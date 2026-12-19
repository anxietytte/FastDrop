<script setup>
import { useOrdersStore } from "../stores/orders";
import { onMounted } from "vue";

const ordersStore = useOrdersStore();
onMounted(() => ordersStore.loadOrders());

const getStatusText = (s) =>
  ({
    new: "Новый",
    assigned: "Назначен",
    in_progress: "В работе",
    delivered: "Доставлен",
    cancelled: "Отменён",
  }[s] || s);
const getStatusClass = (s) => `status-${s}`;
</script>

<template>
  <div class="orders-page">
    <div class="container">
      <h2 class="page-title">Мои заказы</h2>
      <div v-if="ordersStore.loading" class="loading">Загрузка...</div>
      <div v-else-if="ordersStore.orders.length === 0" class="empty-orders">
        <p>У вас пока нет заказов</p>
        <router-link to="/" class="btn btn-primary">Перейти в каталог</router-link>
      </div>
      <div v-else class="orders-list">
        <div v-for="order in ordersStore.orders" :key="order.id" class="order-card">
          <div class="order-header">
            <div class="order-number">Заказ {{ order.number }}</div>
            <div class="order-date">{{ order.created_at }}</div>
            <div class="order-status" :class="getStatusClass(order.status)">
              {{ getStatusText(order.status) }}
            </div>
          </div>
          <div class="order-items">
            <div v-for="item in order.items" :key="item.id" class="order-item">
              <div class="order-item-info">
                <span class="order-item-name">{{ item.title }}</span>
                <span class="order-item-qty">× {{ item.quantity }}</span>
              </div>
              <div class="order-item-price">{{ item.line_total }} ₽</div>
            </div>
          </div>
          <div class="order-footer">
            <div class="order-address">
              <strong>Адрес:</strong> {{ order.delivery_address
              }}<span v-if="order.comment"> · {{ order.comment }}</span>
            </div>
            <div class="order-total">Итого: {{ order.total }} ₽</div>
          </div>
          <div v-if="order.courier_name" class="order-courier">
            <strong>Курьер:</strong> {{ order.courier_name }}
          </div>
          <div v-if="order.cancel_reason" class="order-cancel">
            <strong>Причина отмены:</strong> {{ order.cancel_reason }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.orders-page {
  padding: 40px 0;
  min-height: calc(100vh - 80px);
}
.page-title {
  margin-bottom: 30px;
  font-size: 28px;
}
.loading,
.error {
  text-align: center;
  padding: 60px 20px;
  background: var(--white);
  border-radius: 16px;
  font-size: 18px;
}
.error {
  color: #d32f2f;
}
.empty-orders {
  text-align: center;
  padding: 60px 20px;
  background: var(--white);
  border-radius: 16px;
}
.empty-orders p {
  font-size: 18px;
  color: var(--text-muted);
  margin-bottom: 20px;
}
.orders-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.order-card {
  background: var(--white);
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}
.order-header {
  display: flex;
  align-items: center;
  gap: 20px;
  margin-bottom: 20px;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--border);
  flex-wrap: wrap;
}
.order-number {
  font-size: 18px;
  font-weight: 700;
  color: var(--primary);
}
.order-date {
  font-size: 14px;
  color: var(--text-muted);
  margin-left: auto;
}
.order-status {
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 13px;
  font-weight: 600;
}
.status-new {
  background: #e3f2fd;
  color: #1976d2;
}
.status-assigned,
.status-in_progress {
  background: #fff3e0;
  color: #f57c00;
}
.status-delivered {
  background: #e8f5e9;
  color: #388e3c;
}
.status-cancelled {
  background: #ffebee;
  color: #d32f2f;
}
.order-items {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 20px;
}
.order-item {
  display: flex;
  align-items: center;
  gap: 16px;
  padding-bottom: 12px;
  border-bottom: 1px solid #f0f0f0;
}
.order-item:last-child {
  border-bottom: none;
}
.order-item-img {
  width: 60px;
  height: 60px;
  object-fit: cover;
  border-radius: 8px;
}
.order-item-info {
  flex-grow: 1;
  display: flex;
  gap: 10px;
  align-items: center;
}
.order-item-name {
  font-weight: 600;
  font-size: 15px;
}
.order-item-qty {
  color: var(--text-muted);
  font-size: 14px;
}
.order-item-price {
  font-weight: 700;
  font-size: 15px;
  min-width: 80px;
  text-align: right;
}
.order-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 16px;
  border-top: 1px solid var(--border);
  flex-wrap: wrap;
  gap: 10px;
}
.order-address {
  font-size: 14px;
  color: var(--text-muted);
  flex-grow: 1;
}
.order-total {
  font-size: 20px;
  font-weight: 700;
  color: var(--primary);
}
.order-courier {
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid var(--border);
  font-size: 14px;
}
.order-courier strong {
  color: var(--primary);
}
.order-cancel {
  margin-top: 10px;
  font-size: 13px;
  color: #d32f2f;
}
@media (max-width: 768px) {
  .order-header {
    gap: 10px;
  }
  .order-date {
    margin-left: 0;
    width: 100%;
  }
  .order-footer {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
