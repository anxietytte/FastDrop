const sendError = (res, status, message, errors = null) => {
  if (errors) {
    res.status(status).json({
      error: {
        code: status,
        message: 'Validation error',
        errors
      }
    });
  } else {
    res.status(status).json({ message });
  }
};

const notFound = (res, message = 'Not found') => {
  res.status(404).json({ message, code: 404 });
};

const forbidden = (res, message = 'Forbidden for you') => {
  res.status(403).json({ message });
};

const loginFailed = (res) => {
  res.status(403).json({ message: 'Login failed' });
};

module.exports = { sendError, notFound, forbidden, loginFailed };