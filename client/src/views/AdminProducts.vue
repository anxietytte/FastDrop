<script setup>
import { useProductsStore } from '../stores/products'
import { ref, onMounted } from 'vue'

const productsStore = useProductsStore()

const showForm = ref(false)
const editingProduct = ref(null)
const message = ref('')
const messageType = ref('')

const form = ref({
  name: '',
  description: '',
  price: 0,
  image: '',
  isActive: true,
  isHit: false
})

onMounted(() => {
  productsStore.loadFromLocalStorage()
})

const openAdd = () => {
  editingProduct.value = null
  form.value = { name: '', description: '', price: 0, image: '', isActive: true, isHit: false }
  showForm.value = true
}

const openEdit = (product) => {
  editingProduct.value = product
  form.value = { ...product }
  showForm.value = true
}

const closeForm = () => {
  showForm.value = false
  editingProduct.value = null
}

const submitForm = () => {
  if (!form.value.name.trim()) {
    showMessage('Введите название товара', 'error')
    return
  }
  if (form.value.price <= 0) {
    showMessage('Цена должна быть больше 0', 'error')
    return
  }

  if (editingProduct.value) {
    productsStore.updateProduct(form.value)
    showMessage('Товар обновлён', 'success')
  } else {
    productsStore.addProduct(form.value)
    showMessage('Товар добавлен', 'success')
  }

  closeForm()
}

const deleteProduct = (product) => {
  if (confirm(`Удалить товар "${product.name}"?`)) {
    productsStore.deleteProduct(product.id)
    showMessage('Товар удалён', 'success')
  }
}

const toggleActive = (id) => {
  productsStore.toggleActive(id)
}

const showMessage = (text, type) => {
  message.value = text
  messageType.value = type
  setTimeout(() => { message.value = '' }, 3000)
}
</script>

<template>
  <div class="admin-page">
    <div class="container">
      <div class="page-header">
        <h2 class="page-title">Управление товарами</h2>
        <button @click="openAdd" class="btn btn-primary">+ Добавить товар</button>
      </div>

      <div v-if="message" :class="['message', messageType]">{{ message }}</div>

      <div class="search-bar">
        <input
          type="text"
          v-model="productsStore.searchQuery"
          placeholder="Поиск по названию..."
          class="search-input"
        />
      </div>

      <div class="products-table">
        <div class="table-header">
          <div class="col-image">Фото</div>
          <div class="col-name">Название</div>
          <div class="col-price">Цена</div>
          <div class="col-status">Статус</div>
          <div class="col-actions">Действия</div>
        </div>

        <div v-for="product in productsStore.filteredProducts" :key="product.id" class="table-row">
          <div class="col-image">
            <img :src="product.image" :alt="product.name" class="row-image" />
          </div>
          <div class="col-name">
            <div class="row-name">{{ product.name }}</div>
            <div class="row-desc">{{ product.description }}</div>
          </div>
          <div class="col-price">{{ product.price }} ₽</div>
          <div class="col-status">
            <button
              @click="toggleActive(product.id)"
              :class="['status-badge', product.isActive ? 'active' : 'inactive']"
            >
              {{ product.isActive ? 'В наличии' : 'Нет на складе' }}
            </button>
          </div>
          <div class="col-actions">
            <button @click="openEdit(product)" class="btn btn-small btn-edit">✎</button>
            <button @click="deleteProduct(product)" class="btn btn-small btn-delete">✕</button>
          </div>
        </div>

        <div v-if="productsStore.filteredProducts.length === 0" class="empty-row">
          Товары не найдены
        </div>
      </div>

      <div v-if="showForm" class="modal-overlay" @click.self="closeForm">
        <div class="modal">
          <h3 class="modal-title">
            {{ editingProduct ? 'Редактировать товар' : 'Новый товар' }}
          </h3>

          <div class="form-group">
            <label class="form-label">Название *</label>
            <input type="text" v-model="form.name" class="form-input" />
          </div>

          <div class="form-group">
            <label class="form-label">Описание</label>
            <textarea v-model="form.description" class="form-input" rows="3"></textarea>
          </div>

          <div class="form-group">
            <label class="form-label">Цена *</label>
            <input type="number" v-model.number="form.price" class="form-input" min="1" />
          </div>

          <div class="form-group">
            <label class="form-label">URL изображения</label>
            <input type="text" v-model="form.image" class="form-input" placeholder="https://..." />
          </div>

          <div class="form-group">
            <label class="checkbox-label">
              <input type="checkbox" v-model="form.isActive" />
              <span>В наличии</span>
            </label>
          </div>

          <div class="form-group">
            <label class="checkbox-label">
              <input type="checkbox" v-model="form.isHit" />
              <span>Отметить как хит</span>
            </label>
          </div>

          <div class="modal-actions">
            <button @click="closeForm" class="btn btn-outline">Отмена</button>
            <button @click="submitForm" class="btn btn-primary">Сохранить</button>
          </div>
        </div>
      </div>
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

.search-bar { margin-bottom: 20px; }
.search-input {
  width: 100%;
  max-width: 400px;
  padding: 12px 16px;
  border: 1px solid var(--border);
  border-radius: 10px;
  font-size: 14px;
  outline: none;
}
.search-input:focus { border-color: var(--primary); }

.products-table {
  background: var(--white);
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.table-header, .table-row {
  display: grid;
  grid-template-columns: 80px 2fr 100px 140px 100px;
  gap: 15px;
  padding: 16px 20px;
  align-items: center;
}

.table-header {
  background: #f8f9fa;
  font-weight: 700;
  font-size: 13px;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.table-row {
  border-top: 1px solid var(--border);
}

.row-image {
  width: 60px;
  height: 60px;
  object-fit: cover;
  border-radius: 8px;
}

.row-name { font-weight: 600; font-size: 15px; margin-bottom: 4px; }
.row-desc { font-size: 12px; color: var(--text-muted); }

.status-badge {
  padding: 6px 12px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 600;
  border: none;
  cursor: pointer;
}
.status-badge.active { background: #e8f5e9; color: #388e3c; }
.status-badge.inactive { background: #ffebee; color: #d32f2f; }

.btn-small {
  padding: 6px 10px;
  font-size: 14px;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  margin-right: 5px;
}
.btn-edit { background: #e3f2fd; color: #1976d2; }
.btn-delete { background: #ffebee; color: #d32f2f; }

.empty-row {
  padding: 40px;
  text-align: center;
  color: var(--text-muted);
}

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
  max-height: 90vh;
  overflow-y: auto;
}

.modal-title {
  margin-bottom: 20px;
  font-size: 22px;
}

.form-group { margin-bottom: 16px; }
.form-label {
  display: block;
  margin-bottom: 6px;
  font-weight: 600;
  font-size: 14px;
}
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

.checkbox-label {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
}

.modal-actions {
  display: flex;
  gap: 10px;
  justify-content: flex-end;
  margin-top: 24px;
}

@media (max-width: 768px) {
  .table-header { display: none; }
  .table-row {
    grid-template-columns: 60px 1fr;
    gap: 10px;
    padding: 12px;
  }
  .col-price, .col-status, .col-actions {
    grid-column: 2;
  }
}
</style>