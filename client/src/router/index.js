import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import LoginView from '../views/LoginView.vue'
import RegisterView from '../views/RegisterView.vue'
import CartView from '../views/CartView.vue'
import OrdersView from '../views/OrdersView.vue'
import CourierView from '../views/CourierView.vue'
import AdminDashboard from '../views/AdminDashboard.vue'
import AdminProducts from '../views/AdminProducts.vue'
import AdminOrders from '../views/AdminOrders.vue'
import AdminOrderDetail from '../views/AdminOrderDetail.vue'
import ProductDetailView from '../views/ProductDetailView.vue'
import NotFoundView from '../views/NotFoundView.vue'
import ForbiddenView from '../views/ForbiddenView.vue'

const routes = [
  { path: '/', name: 'home', component: HomeView },
  { path: '/product/:id', name: 'product', component: ProductDetailView },
  { path: '/login', name: 'login', component: LoginView },
  { path: '/register', name: 'register', component: RegisterView },
  { path: '/cart', name: 'cart', component: CartView },
  { path: '/orders', name: 'orders', component: OrdersView, meta: { requiresAuth: true } },
  { path: '/courier', name: 'courier', component: CourierView, meta: { requiresAuth: true, roles: ['courier', 'admin'] } },
  { path: '/admin', name: 'admin', component: AdminDashboard, meta: { requiresAuth: true, roles: ['admin'] } },
  { path: '/admin/products', name: 'admin-products', component: AdminProducts, meta: { requiresAuth: true, roles: ['admin'] } },
  { path: '/admin/orders', name: 'admin-orders', component: AdminOrders, meta: { requiresAuth: true, roles: ['admin'] } },
  { path: '/admin/orders/:id', name: 'admin-order-detail', component: AdminOrderDetail, meta: { requiresAuth: true, roles: ['admin'] } },
  { path: '/403', name: 'forbidden', component: ForbiddenView },
  { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFoundView }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

router.beforeEach((to) => {
  const token = localStorage.getItem('token')
  const user = JSON.parse(localStorage.getItem('user') || 'null')
  if (to.meta.requiresAuth && !token) return { name: 'login' }
  if (to.meta.roles && user && !to.meta.roles.includes(user.role)) return { name: 'forbidden' }
})

export default router