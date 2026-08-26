export const errorHandler = (err, req, res, next) => {
  console.error('Error:', err);

  // Validation Error
  if (err.isJoiError) {
    return res.status(400).json({
      error: 'Validation failed',
      details: err.details
    });
  }

  // JWT Errors
  if (err.name === 'JsonWebTokenError') {
    return res.status(401).json({ error: 'Invalid token' });
  }

  if (err.name === 'TokenExpiredError') {
    return res.status(401).json({ error: 'Token expired' });
  }

  // Custom Application Errors
  if (err.statusCode) {
    return res.status(err.statusCode).json({ error: err.message });
  }

  // Default Server Error
  res.status(500).json({ error: 'Internal server error' });
};

export class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
  }
}
