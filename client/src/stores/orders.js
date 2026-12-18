import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useOrdersStore = defineStore('orders', () => {
  const orders = ref([])
  const orderCounter = ref(1)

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
      status: 'new'
    }

    orders.value.push(order)
    orderCounter.value++

    saveToLocalStorage()
    return order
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

  return { orders, orderCounter, createOrder, loadFromLocalStorage }
})