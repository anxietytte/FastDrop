<script setup>
import { useOrdersStore } from "../stores/orders";
import { ref, computed, onMounted } from "vue";

const ordersStore = useOrdersStore();
const selectedCourier = ref(ordersStore.couriers[0]);

onMounted(() => ordersStore.loadOrders());

const courierOrders = computed(() => {
  return ordersStore.orders.filter((o) => o.courier_name === selectedCourier.value);
});

const assignedOrders = computed(() =>
  courierOrders.value.filter((o) => o.status === "assigned")
);
const inProgressOrders = computed(() =>
  courierOrders.value.filter((o) => o.status === "in_progress")
);
const deliveredOrders = computed(() =>
  courierOrders.value.filter((o) => o.status === "delivered")
);

const handleStart = (id) => {
  ordersStore.changeStatus(id, "in_progress");
};

const handleDeliver = (id) => {
  ordersStore.markAsDelivered(id);
};
</script>

<template>
  <div class="courier-page">
    <div class="container">
      <h2 class="page-title">Кабинет курьера</h2>

      <div class="courier-selector">
        <label>Курьер:</label>
        <select v-model="selectedCourier">
          <option v-for="c in ordersStore.couriers" :key="c" :value="c">{{ c }}</option>
        </select>
      </div>

      <div v-if="ordersStore.orders.length === 0" class="empty-orders">
        Заказов пока нет
      </div>

      <div v-else>
        <h3>Назначено ({{ assignedOrders.length }})</h3>
        <div v-if="assignedOrders.length === 0" class="no-orders">
          Нет назначенных заказов
        </div>
        <div v-else class="orders-list">
          <div v-for="order in assignedOrders" :key="order.id" class="order-card">
            <div class="order-number">Заказ {{ order.number }}</div>
            <div class="order-address">Адрес: {{ order.delivery_address }}</div>
            <div class="order-total">Итого: {{ order.total }} ₽</div>
            <button @click="handleStart(order.id)" class="btn btn-primary btn-full">
              Взять в работу
            </button>
          </div>
        </div>

        <h3>В работе ({{ inProgressOrders.length }})</h3>
        <div v-if="inProgressOrders.length === 0" class="no-orders">
          Нет заказов в работе
        </div>
        <div v-else class="orders-list">
          <div v-for="order in inProgressOrders" :key="order.id" class="order-card">
            <div class="order-number">Заказ {{ order.number }}</div>
            <div class="order-address">Адрес: {{ order.delivery_address }}</div>
            <div class="order-total">Итого: {{ order.total }} ₽</div>
            <button @click="handleDeliver(order.id)" class="btn btn-primary btn-full">
              Доставлен
            </button>
          </div>
        </div>

        <h3>Доставлено ({{ deliveredOrders.length }})</h3>
        <div v-if="deliveredOrders.length === 0" class="no-orders">
          Нет доставленных заказов
        </div>
        <div v-else class="orders-list">
          <div
            v-for="order in deliveredOrders"
            :key="order.id"
            class="order-card delivered"
          >
            <div class="order-number">Заказ {{ order.number }}</div>
            <div class="order-address">Адрес: {{ order.delivery_address }}</div>
            <div class="order-total">Итого: {{ order.total }} ₽</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.courier-page {
  padding: 20px 0;
}
.page-title {
  margin-bottom: 16px;
}
.courier-selector {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 20px;
  padding: 12px;
  background: var(--white);
  border: 1px solid var(--border);
}
.courier-selector select {
  padding: 6px;
  border: 1px solid var(--border);
  border-radius: 4px;
}
h3 {
  margin: 20px 0 12px;
  font-size: 18px;
}
.no-orders {
  padding: 12px;
  background: var(--white);
  border: 1px solid var(--border);
  color: var(--text-muted);
  margin-bottom: 12px;
  font-size: 13px;
}
.empty-orders {
  text-align: center;
  padding: 40px;
  background: var(--white);
  border: 1px solid var(--border);
}
.orders-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.order-card {
  background: var(--white);
  border: 1px solid var(--border);
  padding: 12px;
}
.order-card.delivered {
  opacity: 0.7;
}
.order-number {
  font-weight: bold;
  color: var(--primary);
  margin-bottom: 8px;
}
.order-address {
  font-size: 13px;
  color: var(--text-muted);
  margin-bottom: 8px;
}
.order-total {
  font-weight: bold;
  color: var(--primary);
  margin-bottom: 12px;
}
.btn-full {
  width: 100%;
  padding: 8px;
}
</style>
