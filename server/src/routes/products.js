const express = require('express');
const db = require('../db');
const { notFound } = require('../utils/errors');

const router = express.Router();

router.get('/', (req, res) => {
  const { q, page = 1, limit = 10 } = req.query;
  
  let products = db.products.filter(p => p.is_active);

  if (q) {
    const query = q.toLowerCase();
    products = products.filter(p => p.title.toLowerCase().includes(query));
  }

  const pageNum = parseInt(page);
  const limitNum = parseInt(limit);
  const total = products.length;
  const start = (pageNum - 1) * limitNum;
  const paginatedProducts = products.slice(start, start + limitNum);

  res.json({
    data: paginatedProducts,
    meta: {
      page: pageNum,
      limit: limitNum,
      total
    }
  });
});

router.get('/:id', (req, res) => {
  const product = db.products.find(p => p.id === parseInt(req.params.id));
  
  if (!product) {
    return notFound(res);
  }

  res.json(product);
});

module.exports = router;