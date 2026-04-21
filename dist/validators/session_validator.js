"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handleValidationErrors = exports.validateSessionQuery = exports.validateSessionIdParam = exports.validateAddEvent = exports.validateCreateSession = void 0;
const express_validator_1 = require("express-validator");
const responseHandler_1 = require("../utils/responseHandler");
exports.validateCreateSession = [
    (0, express_validator_1.body)("sessionId").isString().trim().notEmpty().withMessage("sessionId is required"),
    (0, express_validator_1.body)("status")
        .optional()
        .isIn(["initiated", "active", "completed", "failed"])
        .withMessage("status must be one of initiated, active, completed, failed"),
    (0, express_validator_1.body)("language").isString().trim().notEmpty().withMessage("language is required"),
    (0, express_validator_1.body)("startedAt").optional().isISO8601().withMessage("startedAt must be a valid date"),
    (0, express_validator_1.body)("endedAt")
        .optional({ nullable: true })
        .custom((value) => value === null || !Number.isNaN(Date.parse(String(value))))
        .withMessage("endedAt must be null or a valid date"),
    (0, express_validator_1.body)("metadata").optional().isObject().withMessage("metadata must be an object"),
];
exports.validateAddEvent = [
    (0, express_validator_1.param)("sessionId").isString().trim().notEmpty().withMessage("sessionId param is required"),
    (0, express_validator_1.body)("eventId").isString().trim().notEmpty().withMessage("eventId is required"),
    (0, express_validator_1.body)("type")
        .isIn(["user_speech", "bot_speech", "system"])
        .withMessage("type must be user_speech, bot_speech, or system"),
    (0, express_validator_1.body)("payload").isObject().withMessage("payload must be an object"),
    (0, express_validator_1.body)("timestamp").optional().isISO8601().withMessage("timestamp must be a valid date"),
];
exports.validateSessionIdParam = [
    (0, express_validator_1.param)("sessionId").isString().trim().notEmpty().withMessage("sessionId param is required"),
];
exports.validateSessionQuery = [
    (0, express_validator_1.query)("page")
        .optional()
        .isInt({ min: 1 })
        .withMessage("page must be a positive integer"),
    (0, express_validator_1.query)("limit")
        .optional()
        .isInt({ min: 1, max: 100 })
        .withMessage("limit must be between 1 and 100"),
];
const handleValidationErrors = (req, res, next) => {
    const errors = (0, express_validator_1.validationResult)(req);
    if (!errors.isEmpty()) {
        const firstError = errors.array({ onlyFirstError: true })[0];
        (0, responseHandler_1.errorResponse)(res, firstError?.msg ?? "Validation failed", {
            errors: errors.array(),
        }, 400);
        return;
    }
    next();
};
exports.handleValidationErrors = handleValidationErrors;
