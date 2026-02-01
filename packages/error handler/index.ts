export class AppError extends Error {
  public readonly statusCode: number;
  public readonly isOperational: boolean;
  public readonly details?: any;

  constructor(
    message: string,
    statusCode: number,
    isOperational: boolean = true,
    details?: any
  ) {
    super(message);

    this.statusCode = statusCode;
    this.isOperational = isOperational;
    this.details = details;

   const captureStack =
  (Error as unknown as { captureStackTrace?: Function })
    .captureStackTrace;

if (captureStack) {
  captureStack(this, this.constructor);
}

}

  }
// Not found error
export class NotFoundError extends AppError {
  constructor(message = 'Resources not found') {
    super(message, 404);
  }
}

// Validation Error (use for Joi/Zod/react-hook-form validation errors)
export class ValidationError extends AppError {
  constructor(
    message = 'Invalid request data',
    details?: any
  ) {
    super(message, 400, true, details);
  }
}
// Authentication error
export class AuthError extends AppError {
  constructor(message = 'Unauthorized') {
    super(message, 401);
  }
}

// Forbidden Error (For insufficient permissions)
export class ForbiddenError extends AppError {
  constructor(message = 'Forbidden access') {
    super(message, 403);
  }
}

// Database Error (For MongoDB/Postgres errors)
export class DatabaseError extends AppError {
  constructor(message = 'Database error', details?: any) {
    super(message, 500, true, details);
  }
}

//Rate Limit Error(If user exceeds API limits)
export class RateLimitError extends AppError {
  constructor(message = 'Too Many Request Try again later') {
    super(message, 429);
  }
}