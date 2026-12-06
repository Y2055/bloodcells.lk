

/**
 * Final error handler.
 * Only `err.message` set explicitly by our controllers/validators reaches the
 * client; unexpected errors (SQL, stack traces) are logged server-side and
 * replaced with a friendly message.
 */
// eslint-disable-next-line no-unused-vars
const errorMiddleware = (err, req, res, next) => {
  const isInvalidJson = err.type === 'entity.parse.failed';
  const statusCode = err.statusCode || (isInvalidJson ? 400 : 500);
  const isKnown = Boolean(err.statusCode) || isInvalidJson;

  if (!isKnown) {
    console.error(`[error] ${req.method} ${req.originalUrl} ->`, err.message);
  }

  let message = 'Something went wrong on our side. Please try again.';
  if (isInvalidJson) {
    message = 'Request body must contain valid JSON.';
  } else if (isKnown) {
    message = err.message;
  }

  res.status(statusCode).json({
    success: false,
    message,
  });
};

module.exports = errorMiddleware;
