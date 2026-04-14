const errorHandler = (err, req, res, next) => {
  console.error('[ERROR]', err.message, err.stack);
  const status = err.statusCode || err.status || 500;
  res.status(status).json({
    message: err.message || 'Internal Server Error',
    // Only include stack traces in development
    ...(process.env.NODE_ENV !== 'production' && { stack: err.stack }),
  });
};

module.exports = errorHandler;
