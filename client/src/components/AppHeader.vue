<script setup>
import { computed, onMounted } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "../stores/auth";
import { useCartStore } from "../stores/cart";
import { useProductsStore } from "../stores/products";

const router = useRouter();
const authStore = useAuthStore();
const cartStore = useCartStore();
const productsStore = useProductsStore();

const productsSearch = computed({
  get: () => productsStore.searchQuery,
  set: (v) => (productsStore.searchQuery = v),
});

onMounted(() => authStore.checkAuth());

const handleLogout = () => {
  authStore.logout();
  router.push("/");
};
</script>

<template>
  <header class="header">
    <div class="header__inner">
      <router-link to="/" class="header__logo">FastDrop</router-link>
      <div class="header__search">
        <input
          type="text"
          id="search"
          name="search"
          placeholder="Найти блюдо..."
          class="search-input"
          v-model="productsSearch"
        />
      </div>
      <div class="header__actions">
        <router-link to="/cart" class="btn btn-outline cart-btn">
          Корзина
          <span v-if="cartStore.totalCount > 0" class="cart-count">{{
            cartStore.totalCount
          }}</span>
        </router-link>
        <router-link v-if="!authStore.isAuthenticated" to="/login" class="btn btn-primary"
          >Войти</router-link
        >
        <template v-else>
          <router-link to="/orders" class="btn btn-outline">Мои заказы</router-link>
          <router-link
            v-if="authStore.user?.role === 'courier' || authStore.user?.role === 'admin'"
            to="/courier"
            class="btn btn-outline"
            >Курьер</router-link
          >
          <router-link
            v-if="authStore.user?.role === 'admin'"
            to="/admin"
            class="btn btn-outline"
            >Админ</router-link
          >
          <button @click="handleLogout" class="btn btn-primary">Выйти</button>
        </template>
      </div>
    </div>
  </header>
</template>

<style scoped>
.header {
  background: var(--white);
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  padding: 20px 0;
  position: sticky;
  top: 0;
  z-index: 100;
}
.header__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 30px;
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 60px;
}
.header__logo {
  font-size: 24px;
  font-weight: 800;
  color: var(--primary);
}
.header__search {
  flex-grow: 1;
  max-width: 400px;
}
.search-input {
  width: 100%;
  padding: 12px 18px;
  border: 1px solid var(--border);
  border-radius: 20px;
  outline: none;
  font-size: 14px;
}
.search-input:focus {
  border-color: var(--primary);
}
.header__actions {
  display: flex;
  gap: 12px;
  align-items: center;
  flex-wrap: wrap;
}
.header__actions .btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 12px 20px;
}
.cart-btn {
  position: relative;
}
.cart-count {
  background: var(--primary);
  color: white;
  border-radius: 50%;
  padding: 2px 8px;
  font-size: 12px;
  font-weight: bold;
  min-width: 20px;
  text-align: center;
}
@media (max-width: 768px) {
  .header__inner {
    padding: 0 20px;
    gap: 10px;
    flex-wrap: wrap;
  }
  .header__search {
    order: 3;
    flex-basis: 100%;
    max-width: 100%;
  }
}
</style>
