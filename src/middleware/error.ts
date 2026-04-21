import { ErrorRequestHandler, RequestHandler } from "express";
import { errorResponse } from "../utils/responseHandler";

export class AppError extends Error {
  public readonly statusCode: number;

  constructor(message: string, statusCode = 500) {
    super(message);
    this.statusCode = statusCode;
    this.name = "AppError";
  }
}

export const notFoundHandler: RequestHandler = (_req, res) => {
  errorResponse(res, "Route not found", {}, 404);
};

export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  if (err && typeof err === "object" && "code" in err && err.code === 11000) {
    errorResponse(res, "Duplicate resource request detected", {}, 200);
    return;
  }

  if (err instanceof AppError) {
    errorResponse(res, err.message, {}, err.statusCode);
    return;
  }

  const message = err instanceof Error ? err.message : "Internal server error";
  errorResponse(res, message, {}, 500);
};
