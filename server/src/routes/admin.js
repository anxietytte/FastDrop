const express = require('express');
const db = require('../db');
const { auth, requireRole } = require('../middleware/auth');
const { notFound, sendError } = require('../utils/errors');

const router = express.Router();

router.use(auth);
router.use(requireRole('admin'));

router.post('/products', (req, res) => {
  const { title, description, price, image_url, is_active } = req.body;
  const errors = {};

  if (!title) errors.title = ['field title can not be blank'];
  if (!price || price <= 0) errors.price = ['price must be greater than 0'];

  if (Object.keys(errors).length > 0) {
    return sendError(res, 422, 'Validation error', errors);
  }

  const newProduct = {
    id: db.nextProductId++,
    title,
    description: description || '',
    price,
    image_url: image_url || '',
    is_active: is_active !== undefined ? is_active : true,
    created_at: new Date().toISOString()
  };

  db.products.push(newProduct);
  res.status(201).json(newProduct);
});

router.put('/products/:id', (req, res) => {
  const product = db.products.find(p => p.id === parseInt(req.params.id));
  
  if (!product) {
    return notFound(res);
  }

  const { title, description, price, image_url, is_active } = req.body;

  if (title) product.title = title;
  if (description !== undefined) product.description = description;
  if (price) product.price = price;
  if (image_url) product.image_url = image_url;
  if (is_active !== undefined) product.is_active = is_active;

  res.json(product);
});

router.delete('/products/:id', (req, res) => {
  const index = db.products.findIndex(p => p.id === parseInt(req.params.id));
  
  if (index === -1) {
    return notFound(res);
  }

  db.products.splice(index, 1);
  res.status(204).send();
});

router.get('/couriers', (req, res) => {
  const couriers = db.users
    .filter(u => u.role === 'courier')
    .map(u => ({ id: u.id, name: u.name, email: u.email }));
  
  res.json({ data: couriers });
});

router.post('/orders/:id/assign', (req, res) => {
  const order = db.orders.find(o => o.id === parseInt(req.params.id));
  
  if (!order) {
    return notFound(res);
  }

  if (order.status === 'cancelled') {
    return sendError(res, 422, 'Cannot assign courier to cancelled order');
  }

  const { courier_id } = req.body;
  const courier = db.users.find(u => u.id === courier_id && u.role === 'courier');

  if (!courier) {
    return sendError(res, 422, 'Courier not found');
  }

  order.courier_id = courier_id;
  order.status = 'assigned';

  res.json(order);
});

router.patch('/orders/:id/status', (req, res) => {
  const order = db.orders.find(o => o.id === parseInt(req.params.id));
  
  if (!order) {
    return notFound(res);
  }

  const { status } = req.body;
  const validStatuses = ['new', 'assigned', 'in_progress', 'delivered', 'cancelled'];

  if (!validStatuses.includes(status)) {
    return sendError(res, 422, 'Invalid status');
  }

  order.status = status;
  res.json(order);
});

module.exports = router;