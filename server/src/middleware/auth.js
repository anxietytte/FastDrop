const jwt = require('jsonwebtoken');
const db = require('../db');
const { loginFailed, forbidden } = require('../utils/errors');

const auth = (req, res, next) => {
  const authHeader = req.headers.authorization;
  
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return loginFailed(res);
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    const tokenRecord = db.tokens.find(t => t.token === token);
    if (!tokenRecord) {
      return loginFailed(res);
    }

    const user = db.users.find(u => u.id === decoded.userId);
    if (!user) {
      return loginFailed(res);
    }

    req.user = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role
    };
    next();
  } catch (err) {
    return loginFailed(res);
  }
};

const requireRole = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return forbidden(res);
    }
    next();
  };
};

module.exports = { auth, requireRole };