/**
 * HTTP status codes used throughout the application.
 * Keeping them as named constants avoids magic numbers in handlers.
 */
export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  NO_CONTENT: 204,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  UNPROCESSABLE_ENTITY: 422,
  TOO_MANY_REQUESTS: 429,
  INTERNAL_SERVER_ERROR: 500,
  SERVICE_UNAVAILABLE: 503,
} as const;

/**
 * Standard success/error messages reused across the app.
 */
export const MESSAGES = {
  SERVER_RUNNING: 'Task Manager Backend Running',
  NOT_FOUND: 'Resource not found',
  INTERNAL_ERROR: 'Internal server error',
  VALIDATION_ERROR: 'Validation failed',
  UNAUTHORIZED: 'Unauthorized access',
  FORBIDDEN: 'Forbidden',
  TOO_MANY_REQUESTS: 'Too many requests, please try again later',
} as const;

/**
 * API versioning prefix.
 */
export const API_PREFIX = '/api/v1' as const;
