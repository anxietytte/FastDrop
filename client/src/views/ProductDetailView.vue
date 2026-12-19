<script setup>
import { computed, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useProductsStore } from "../stores/products";
import { useCartStore } from "../stores/cart";

const route = useRoute();
const router = useRouter();
const productsStore = useProductsStore();
const cartStore = useCartStore();

const quantity = ref(1);

const product = computed(() => {
  const id = Number(route.params.id);
  return productsStore.products.find((p) => p.id === id);
});

const handleAddToCart = () => {
  if (!product.value) return;
  for (let i = 0; i < quantity.value; i++) {
    cartStore.addToCart({
      id: product.value.id,
      name: product.value.title,
      description: product.value.description,
      price: product.value.price,
      image: product.value.image_url,
      isHit: product.value.is_hit,
    });
  }
  router.push("/cart");
};
</script>

<template>
  <main class="product-page">
    <div class="container">
      <button @click="router.back()" class="btn btn-outline back-btn">Назад</button>

      <div v-if="!product" class="not-found">
        <p>Товар не найден</p>
        <router-link to="/" class="btn btn-primary">В каталог</router-link>
      </div>

      <div v-else class="product-detail">
        <div class="image-section">
          <img :src="product.image_url" :alt="product.title" class="detail-img" />
          <div v-if="product.is_hit" class="badge">Хит продаж</div>
        </div>

        <div class="info-section">
          <h1 class="detail-title">{{ product.title }}</h1>
          <div class="detail-price">{{ product.price }} ₽</div>
          <p class="detail-desc">{{ product.description }}</p>

          <div class="quantity-block">
            <span class="quantity-label">Количество:</span>
            <div class="quantity-controls">
              <button @click="quantity > 1 ? quantity-- : null" class="btn btn-small">
                -
              </button>
              <span class="quantity-value">{{ quantity }}</span>
              <button @click="quantity++" class="btn btn-small">+</button>
            </div>
          </div>

          <button @click="handleAddToCart" class="btn btn-primary btn-full">
            Добавить в корзину — {{ product.price * quantity }} ₽
          </button>
        </div>
      </div>
    </div>
  </main>
</template>

<style scoped>
.product-page {
  padding: 40px 0;
  min-height: calc(100vh - 80px);
}
.container {
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 60px;
}
.back-btn {
  margin-bottom: 24px;
  padding: 10px 20px;
}
.not-found {
  text-align: center;
  padding: 60px 20px;
  background: var(--white);
  border-radius: 16px;
}
.not-found p {
  font-size: 18px;
  color: var(--text-muted);
  margin-bottom: 20px;
}
.product-detail {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  background: var(--white);
  border-radius: 20px;
  padding: 30px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
}
.image-section {
  position: relative;
}
.detail-img {
  width: 100%;
  height: 400px;
  object-fit: cover;
  border-radius: 16px;
  background: #f5f5f5;
}
.badge {
  position: absolute;
  top: 20px;
  left: 20px;
  background: var(--primary);
  color: white;
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 13px;
  font-weight: 600;
}
.info-section {
  display: flex;
  flex-direction: column;
}
.detail-title {
  font-size: 32px;
  font-weight: 800;
  margin-bottom: 12px;
}
.detail-price {
  font-size: 36px;
  font-weight: 800;
  color: var(--primary);
  margin-bottom: 20px;
}
.detail-desc {
  font-size: 16px;
  color: var(--text-muted);
  line-height: 1.6;
  margin-bottom: 24px;
}
.quantity-block {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
}
.quantity-label {
  font-weight: 600;
  font-size: 15px;
}
.quantity-controls {
  display: flex;
  align-items: center;
  gap: 12px;
}
.quantity-value {
  font-weight: 700;
  font-size: 18px;
  min-width: 30px;
  text-align: center;
}
.btn-full {
  width: 100%;
  padding: 16px;
  font-size: 16px;
  font-weight: 600;
  margin-top: auto;
}
@media (max-width: 768px) {
  .container {
    padding: 0 20px;
  }
  .product-detail {
    grid-template-columns: 1fr;
    gap: 24px;
    padding: 20px;
  }
  .detail-img {
    height: 280px;
  }
  .detail-title {
    font-size: 24px;
  }
  .detail-price {
    font-size: 28px;
  }
}
</style>
