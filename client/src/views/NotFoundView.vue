<template>
  <div class="system-page">
    <div class="error-card">
      <div class="error-code">404</div>
      <h1 class="error-title">Страница не найдена</h1>
      <p class="error-text">Запрашиваемая страница не существует.</p>
      <router-link to="/" class="btn btn-primary">На главную</router-link>
    </div>
  </div>
</template>

<style scoped>
.system-page {
  min-height: calc(100vh - 80px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px 20px;
}
.error-card {
  text-align: center;
  background: var(--white);
  padding: 60px 40px;
  border-radius: 20px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  max-width: 500px;
  width: 100%;
}
.error-code {
  font-size: 120px;
  font-weight: 900;
  color: var(--primary);
  line-height: 1;
  margin-bottom: 20px;
}
.error-title {
  font-size: 28px;
  margin-bottom: 16px;
}
.error-text {
  color: var(--text-muted);
  margin-bottom: 30px;
  font-size: 16px;
}
</style>
