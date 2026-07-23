import { Response } from 'express';
import { HTTP_STATUS } from '../constants';
import { ApiResponse, ResponseMeta } from '../interfaces';

/**
 * Centralised response helper.
 *
 * Ensures every API response has the same shape:
 *   { success, message, data?, errors?, meta? }
 *
 * Usage:
 *   sendSuccess(res, 'Tasks fetched', tasks);
 *   sendSuccess(res, 'Task created', task, HTTP_STATUS.CREATED);
 *   sendError(res, 'Not found', 404);
 */

export const sendSuccess = <T>(
  res: Response,
  message: string,
  data?: T,
  statusCode: number = HTTP_STATUS.OK,
  meta?: ResponseMeta,
): Response<ApiResponse<T>> => {
  const payload: ApiResponse<T> = {
    success: true,
    message,
    ...(data !== undefined && { data }),
    ...(meta && { meta }),
  };
  return res.status(statusCode).json(payload);
};

export const sendCreated = <T>(
  res: Response,
  message: string,
  data?: T,
): Response<ApiResponse<T>> => {
  return sendSuccess(res, message, data, HTTP_STATUS.CREATED);
};

export const sendNoContent = (res: Response): Response => {
  return res.status(HTTP_STATUS.NO_CONTENT).send();
};

export const sendError = (
  res: Response,
  message: string,
  statusCode: number = HTTP_STATUS.INTERNAL_SERVER_ERROR,
  errors?: unknown,
): Response<ApiResponse> => {
  const payload: ApiResponse = {
    success: false,
    message,
    ...(errors !== undefined && { errors }),
  };
  return res.status(statusCode).json(payload);
};

export const sendPaginated = <T>(
  res: Response,
  message: string,
  data: T[],
  meta: ResponseMeta,
): Response<ApiResponse<T[]>> => {
  return sendSuccess(res, message, data, HTTP_STATUS.OK, meta);
};
