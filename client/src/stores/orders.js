import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useOrdersStore = defineStore('orders', () => {
  const orders = ref(JSON.parse(localStorage.getItem('orders')) || [])
  const couriers = ['Иван Петров', 'Анна Сидорова', 'Дмитрий Козлов', 'Мария Иванова', 'Алексей Смирнов']

  const save = () => localStorage.setItem('orders', JSON.stringify(orders.value))

  const loadOrders = () => {
    orders.value = JSON.parse(localStorage.getItem('orders')) || []
  }

  const createOrder = (items, address, comment) => {
    const id = orders.value.length ? Math.max(...orders.value.map(o => o.id)) + 1 : 1
    const order = {
      id,
      number: `FD-${String(id).padStart(4, '0')}`,
      user_id: 1,
      courier_id: null,
      courier_name: null,
      delivery_address: address,
      comment: comment || '',
      status: 'new',
      total: items.reduce((s, i) => s + i.price * i.quantity, 0),
      cancel_reason: null,
      created_at: new Date().toLocaleString('ru-RU'),
      items: items.map(i => ({ id: i.id, title: i.name, image_url: i.image, price: i.price, quantity: i.quantity, line_total: i.price * i.quantity }))
    }
    orders.value.push(order)
    save()
    return order
  }

  const cancelOrder = (id, reason) => {
    const o = orders.value.find(x => x.id === id)
    if (o) { o.status = 'cancelled'; o.cancel_reason = reason || 'Отменено'; save() }
  }

  const assignCourier = (id, name) => {
    const o = orders.value.find(x => x.id === id)
    if (o) { o.courier_name = name; o.courier_id = couriers.indexOf(name) + 1; o.status = 'assigned'; save() }
  }

  const markAsDelivered = (id) => {
    const o = orders.value.find(x => x.id === id)
    if (o) { o.status = 'delivered'; save() }
  }

  const changeStatus = (id, status) => {
    const o = orders.value.find(x => x.id === id)
    if (o) { o.status = status; save() }
  }

  return { orders, couriers, loadOrders, createOrder, cancelOrder, assignCourier, markAsDelivered, changeStatus }
})