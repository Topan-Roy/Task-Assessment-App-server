import { Request } from 'express';

/**
 * Base shape for all paginated query parameters.
 */
export interface PaginationQuery {
  page?: number;
  limit?: number;
}

/**
 * Shape of every standardised API response returned by the response helper.
 */
export interface ApiResponse<T = unknown> {
  success: boolean;
  message: string;
  data?: T;
  errors?: unknown;
  meta?: ResponseMeta;
}

/**
 * Optional metadata attached to paginated responses.
 */
export interface ResponseMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

/**
 * Extends Express Request to carry an authenticated user payload.
 * Populated by the auth middleware once JWT auth is wired in.
 */
export interface AuthenticatedRequest extends Request {
  user?: {
    id: string;
    email: string;
    role?: string;
  };
}
