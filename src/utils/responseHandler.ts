import { Response } from "express";

export const sendResponse = <T>(
  res: Response,
  success: boolean,
  message: string,
  data: T,
  statusCode = 200,
): Response => {
  return res.status(statusCode).json({
    success,
    message,
    data,
  });
};

export const successResponse = <T>(
  res: Response,
  message: string,
  data: T,
  statusCode = 200,
): Response => {
  return sendResponse(res, true, message, data, statusCode);
};

export const errorResponse = (
  res: Response,
  message: string,
  data: Record<string, unknown> = {},
  statusCode = 500,
): Response => {
  return sendResponse(res, false, message, data, statusCode);
};
