/**
 * Utility type — makes every property in T optional and nullable.
 */
export type Nullable<T> = T | null;

/**
 * Utility type — makes every property in T optional.
 */
export type Optional<T> = T | undefined;

/**
 * Generic async service result wrapper.
 * Prefer returning this from service/repository layers instead of throwing
 * so callers can pattern-match on success/failure.
 */
export type ServiceResult<T> =
  | { success: true; data: T }
  | { success: false; error: string; statusCode?: number };

/**
 * Environment names.
 */
export type NodeEnv = 'development' | 'production' | 'test';

/**
 * Re-export commonly used Express types for convenience.
 */
export type { Request, Response, NextFunction } from 'express';
