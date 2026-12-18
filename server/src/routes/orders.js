const express = require('express');
const db = require('../db');
const { auth, requireRole } = require('../middleware/auth');
const { notFound, sendError, forbidden } = require('../utils/errors');

const router = express.Router();

router.use(auth);

router.get('/', (req, res) => {
  let orders = [];

  if (req.user.role === 'admin') {
    orders = db.orders;
  } else if (req.user.role === 'courier') {
    orders = db.orders.filter(o => o.courier_id === req.user.id);
  } else {
    orders = db.orders.filter(o => o.user_id === req.user.id);
  }

  res.json({ data: orders });
});

router.post('/', requireRole('client'), (req, res) => {
  const { delivery_address, comment, items } = req.body;
  const errors = {};

  if (!delivery_address) errors.delivery_address = ['field delivery_address can not be blank'];
  if (!items || !Array.isArray(items) || items.length === 0) {
    errors.items = ['items array is required'];
  }

  if (Object.keys(errors).length > 0) {
    return sendError(res, 422, 'Validation error', errors);
  }

  let total = 0;
  const orderItems = [];

  for (const item of items) {
    const product = db.products.find(p => p.id === item.product_id);
    
    if (!product) {
      return sendError(res, 422, 'Validation error', {
        items: [`product with id ${item.product_id} not found`]
      });
    }

    if (!product.is_active) {
      return sendError(res, 422, 'Validation error', {
        items: [`product ${product.title} is not available`]
      });
    }

    if (!item.quantity || item.quantity <= 0) {
      return sendError(res, 422, 'Validation error', {
        items: [`quantity must be greater than 0 for product ${product.title}`]
      });
    }

    const lineTotal = product.price * item.quantity;
    total += lineTotal;

    orderItems.push({
      id: db.nextOrderItemId++,
      order_id: null,
      product_id: product.id,
      title: product.title,
      price: product.price,
      quantity: item.quantity,
      line_total: lineTotal
    });
  }

  const newOrder = {
    id: db.nextOrderId++,
    user_id: req.user.id,
    courier_id: null,
    delivery_address,
    comment: comment || '',
    status: 'new',
    total,
    cancel_reason: null,
    created_at: new Date().toISOString()
  };

  db.orders.push(newOrder);

  orderItems.forEach(item => {
    item.order_id = newOrder.id;
    db.orderItems.push(item);
  });

  const response = {
    ...newOrder,
    items: orderItems
  };

  res.status(201).json(response);
});

router.post('/:id/cancel', (req, res) => {
  const order = db.orders.find(o => o.id === parseInt(req.params.id));
  
  if (!order) {
    return notFound(res);
  }

  if (order.user_id !== req.user.id) {
    return forbidden(res);
  }

  if (order.status === 'delivered' || order.status === 'cancelled') {
    return sendError(res, 422, 'Cannot cancel order with current status');
  }

  order.status = 'cancelled';
  order.cancel_reason = req.body.reason || 'Cancelled by user';

  res.status(201).json(order);
});

router.patch('/:id/status', (req, res) => {
  const order = db.orders.find(o => o.id === parseInt(req.params.id));
  
  if (!order) {
    return notFound(res);
  }

  if (req.user.role !== 'courier' || order.courier_id !== req.user.id) {
    return forbidden(res);
  }

  const { status } = req.body;

  if (status !== 'delivered') {
    return sendError(res, 422, 'Courier can only set status to delivered');
  }

  if (order.status !== 'assigned' && order.status !== 'in_progress') {
    return sendError(res, 422, 'Cannot deliver order with current status');
  }

  order.status = 'delivered';
  res.json(order);
});

module.exports = router;