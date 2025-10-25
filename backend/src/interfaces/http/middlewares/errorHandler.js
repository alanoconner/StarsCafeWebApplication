const environment = require('../../../config/environment');

// eslint-disable-next-line no-unused-vars
const errorHandler = (err, _req, res, _next) => {
  const statusCode = err.statusCode || 500;

  const payload = {
    message: err.message || 'An unexpected error occurred',
  };

  if (environment.nodeEnv !== 'production') {
    payload.stack = err.stack;
  }

  res.status(statusCode).json(payload);
};

module.exports = errorHandler;
