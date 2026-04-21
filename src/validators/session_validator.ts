import { RequestHandler } from "express";
import { validationResult, body, param, query } from "express-validator";
import { errorResponse } from "../utils/responseHandler";

export const validateCreateSession = [
  body("sessionId").isString().trim().notEmpty().withMessage("sessionId is required"),
  body("status")
    .optional()
    .isIn(["initiated", "active", "completed", "failed"])
    .withMessage("status must be one of initiated, active, completed, failed"),
  body("language").isString().trim().notEmpty().withMessage("language is required"),
  body("startedAt").optional().isISO8601().withMessage("startedAt must be a valid date"),
  body("endedAt")
    .optional({ nullable: true })
    .custom((value) => value === null || !Number.isNaN(Date.parse(String(value))))
    .withMessage("endedAt must be null or a valid date"),
  body("metadata").optional().isObject().withMessage("metadata must be an object"),
];

export const validateAddEvent = [
  param("sessionId").isString().trim().notEmpty().withMessage("sessionId param is required"),
  body("eventId").isString().trim().notEmpty().withMessage("eventId is required"),
  body("type")
    .isIn(["user_speech", "bot_speech", "system"])
    .withMessage("type must be user_speech, bot_speech, or system"),
  body("payload").isObject().withMessage("payload must be an object"),
  body("timestamp").optional().isISO8601().withMessage("timestamp must be a valid date"),
];

export const validateSessionIdParam = [
  param("sessionId").isString().trim().notEmpty().withMessage("sessionId param is required"),
];

export const validateSessionQuery = [
  query("page")
    .optional()
    .isInt({ min: 1 })
    .withMessage("page must be a positive integer"),
  query("limit")
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage("limit must be between 1 and 100"),
];

export const handleValidationErrors: RequestHandler = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    const firstError = errors.array({ onlyFirstError: true })[0];
    errorResponse(res, firstError?.msg ?? "Validation failed", {
      errors: errors.array(),
    }, 400);
    return;
  }

  next();
};
