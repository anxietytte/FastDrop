<script setup>
import { useOrdersStore } from '../stores/orders'
import { useProductsStore } from '../stores/products'
import { onMounted } from 'vue'

const ordersStore = useOrdersStore()
const productsStore = useProductsStore()

onMounted(() => {
  ordersStore.loadFromLocalStorage()
  productsStore.loadFromLocalStorage()
})

const stats = [
  { label: 'Новые заказы', key: 'new', color: '#1976d2'},
  { label: 'В работе', key: 'processing', color: '#f57c00'},
  { label: 'Доставлено', key: 'delivered', color: '#388e3c'},
  { label: 'Отменено', key: 'cancelled', color: '#d32f2f' }
]

const getStatCount = (key) => {
  return ordersStore.orders.filter(o => o.status === key).length
}
</script>

<template>
  <div class="admin-page">
    <div class="container">
      <h2 class="page-title">Панель администратора</h2>

      <div class="stats-grid">
        <div v-for="stat in stats" :key="stat.key" class="stat-card">
          <div class="stat-icon" :style="{ background: stat.color + '20' }">
            <span>{{ stat.icon }}</span>
          </div>
          <div class="stat-info">
            <div class="stat-value">{{ getStatCount(stat.key) }}</div>
            <div class="stat-label">{{ stat.label }}</div>
          </div>
        </div>
      </div>

      <div class="admin-actions">
        <router-link to="/admin/products" class="action-card">
          <h3>Управление товарами</h3>
          <p>Добавление, редактирование, удаление товаров</p>
          <span class="action-count">{{ productsStore.products.length }} товаров</span>
        </router-link>

        <router-link to="/admin/orders" class="action-card">
          <h3>Управление заказами</h3>
          <p>Просмотр, фильтрация, назначение курьеров</p>
          <span class="action-count">{{ ordersStore.orders.length }} заказов</span>
        </router-link>
      </div>
    </div>
  </div>
</template>

<style scoped>
.admin-page { padding: 40px 0; min-height: calc(100vh - 80px); }
.page-title { margin-bottom: 30px; font-size: 28px; }

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 20px;
  margin-bottom: 40px;
}

.stat-card {
  background: var(--white);
  border-radius: 16px;
  padding: 24px;
  display: flex;
  align-items: center;
  gap: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.stat-icon {
  width: 60px;
  height: 60px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28px;
  flex-shrink: 0;
}

.stat-value {
  font-size: 32px;
  font-weight: 800;
  color: var(--text-main);
  line-height: 1;
}

.stat-label {
  font-size: 14px;
  color: var(--text-muted);
  margin-top: 4px;
}

.admin-actions {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
}

.action-card {
  background: var(--white);
  border-radius: 16px;
  padding: 30px;
  text-decoration: none;
  color: inherit;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  transition: transform 0.2s, box-shadow 0.2s;
  display: block;
}

.action-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
}

.action-icon {
  font-size: 40px;
  margin-bottom: 16px;
}

.action-card h3 {
  font-size: 20px;
  margin-bottom: 8px;
  color: var(--text-main);
}

.action-card p {
  color: var(--text-muted);
  font-size: 14px;
  margin-bottom: 16px;
}

.action-count {
  display: inline-block;
  background: var(--primary);
  color: white;
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 13px;
  font-weight: 600;
}
</style>