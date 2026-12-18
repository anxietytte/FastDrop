const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const db = require('../db');
const { auth } = require('../middleware/auth');
const { sendError, loginFailed } = require('../utils/errors');

const router = express.Router();

router.post('/registration', (req, res) => {
  const { name, email, phone, password } = req.body;
  const errors = {};

  if (!name || typeof name !== 'string') {
    errors.name = ['field name can not be blank'];
  } else if (name[0] !== name[0].toUpperCase()) {
    errors.name = ['first letter must be uppercase'];
  }

  if (!email || typeof email !== 'string') {
    errors.email = ['field email can not be blank'];
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = ['invalid email format'];
  } else if (db.users.find(u => u.email === email)) {
    errors.email = ['email already exists'];
  }

  if (!phone || typeof phone !== 'string') {
    errors.phone = ['field phone can not be blank'];
  } else if (!/^\+7 \d{3} \d{3}-\d{2}-\d{2}$/.test(phone)) {
    errors.phone = ['invalid phone format, use +7 XXX XXX-XX-XX'];
  }

  if (!password || typeof password !== 'string') {
    errors.password = ['field password can not be blank'];
  } else if (password.length < 3) {
    errors.password = ['password must be at least 3 characters'];
  } else if (!/[a-z]/.test(password) || !/[A-Z]/.test(password) || !/[0-9]/.test(password)) {
    errors.password = ['password must contain lowercase, uppercase and digit'];
  }

  if (Object.keys(errors).length > 0) {
    return sendError(res, 422, 'Validation error', errors);
  }

  const hashedPassword = bcrypt.hashSync(password, 10);
  const newUser = {
    id: db.nextUserId++,
    name,
    email,
    password: hashedPassword,
    phone,
    role: 'client',
    created_at: new Date().toISOString()
  };

  db.users.push(newUser);

  const userResponse = {
    id: newUser.id,
    name: newUser.name,
    email: newUser.email,
    role: newUser.role
  };

  res.status(201).json(userResponse);
});

router.post('/login', (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return loginFailed(res);
  }

  const user = db.users.find(u => u.email === email);

  if (!user || !bcrypt.compareSync(password, user.password)) {
    return loginFailed(res);
  }

  const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN
  });

  db.tokens.push({
    user_id: user.id,
    token,
    created_at: new Date().toISOString()
  });

  const userData = {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role
  };

  res.status(200).json({
    data: {
      user: userData,
      token
    }
  });
});

router.post('/logout', auth, (req, res) => {
  const authHeader = req.headers.authorization;
  const token = authHeader.split(' ')[1];

  db.tokens = db.tokens.filter(t => t.token !== token);

  res.status(204).send();
});

module.exports = router;