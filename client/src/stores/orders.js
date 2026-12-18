import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useOrdersStore = defineStore('orders', () => {
  const orders = ref([])
  const orderCounter = ref(1)

  const couriers = [
    'Иван Петров',
    'Анна Сидорова',
    'Дмитрий Козлов',
    'Мария Иванова',
    'Алексей Смирнов'
  ]

  const getRandomCourier = () => {
    const randomIndex = Math.floor(Math.random() * couriers.length)
    return couriers[randomIndex]
  }

  const createOrder = (cartItems, totalPrice, address, comment) => {
    const orderNumber = orderCounter.value

    const order = {
      id: orderNumber,
      number: `FD-${String(orderNumber).padStart(4, '0')}`,
      date: new Date().toLocaleString('ru-RU'),
      items: [...cartItems],
      totalPrice,
      address,
      comment,
      status: 'new',
      courier: null
    }

    if (Math.random() < 0.7) {
      order.courier = getRandomCourier()
      order.status = 'processing'
    }

    orders.value.push(order)
    orderCounter.value++

    saveToLocalStorage()
    return order
  }

  const assignCourier = (orderId, courierName) => {
    const order = orders.value.find(o => o.id === orderId)
    if (order) {
      order.courier = courierName
      order.status = 'processing'
      saveToLocalStorage()
    }
  }

  const markAsDelivered = (orderId) => {
    const order = orders.value.find(o => o.id === orderId)
    if (order) {
      order.status = 'delivered'
      saveToLocalStorage()
    }
  }

  const getNewOrders = () => {
    return orders.value.filter(o => o.status === 'new')
  }

  const getOrdersByCourier = (courierName) => {
    return orders.value.filter(o => o.courier === courierName)
  }

  const saveToLocalStorage = () => {
    localStorage.setItem('orders', JSON.stringify(orders.value))
    localStorage.setItem('orderCounter', String(orderCounter.value))
  }

  const loadFromLocalStorage = () => {
    const savedOrders = localStorage.getItem('orders')
    const savedCounter = localStorage.getItem('orderCounter')
    if (savedOrders) orders.value = JSON.parse(savedOrders)
    if (savedCounter) orderCounter.value = Number(savedCounter)
  }

  return {
    orders,
    orderCounter,
    couriers,
    createOrder,
    assignCourier,
    markAsDelivered,
    getNewOrders,
    getOrdersByCourier,
    loadFromLocalStorage
  }
})