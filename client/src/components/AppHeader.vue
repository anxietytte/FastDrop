<template>
  <header class="header">
    <div class="container header__inner">
      <a href="/" class="header__logo">
        FastDrop
      </a>

      <div class="header__search">
        <input type="text" placeholder="Найти блюдо..." class="search-input" />
      </div>

      <div class="header__actions">
        <button class="btn btn-outline">Корзина</button>
        <button class="btn btn-primary">Войти</button>
      </div>
    </div>
  </header>
</template>

<style scoped>
.header {
  background-color: var(--white);
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  padding: 15px 0;
  position: sticky;
  top: 0;
  z-index: 100;
}

.header__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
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
  padding: 10px 15px;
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
  gap: 10px;
}
</style>