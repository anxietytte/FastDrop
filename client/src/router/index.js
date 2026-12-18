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

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/login', name: 'login', component: LoginView },
    { path: '/register', name: 'register', component: RegisterView },
    { path: '/cart', name: 'cart', component: CartView },
    { path: '/orders', name: 'orders', component: OrdersView },
    { path: '/courier', name: 'courier', component: CourierView },
    { path: '/admin', name: 'admin', component: AdminDashboard },
    { path: '/admin/products', name: 'admin-products', component: AdminProducts },
    { path: '/admin/orders', name: 'admin-orders', component: AdminOrders },
    { path: '/admin/orders/:id', name: 'admin-order-detail', component: AdminOrderDetail }
  ]
})

export default router