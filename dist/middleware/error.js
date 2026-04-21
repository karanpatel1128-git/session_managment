"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = exports.notFoundHandler = exports.AppError = void 0;
const responseHandler_1 = require("../utils/responseHandler");
class AppError extends Error {
    constructor(message, statusCode = 500) {
        super(message);
        this.statusCode = statusCode;
        this.name = "AppError";
    }
}
exports.AppError = AppError;
const notFoundHandler = (_req, res) => {
    (0, responseHandler_1.errorResponse)(res, "Route not found", {}, 404);
};
exports.notFoundHandler = notFoundHandler;
const errorHandler = (err, _req, res, _next) => {
    if (err && typeof err === "object" && "code" in err && err.code === 11000) {
        (0, responseHandler_1.errorResponse)(res, "Duplicate resource request detected", {}, 200);
        return;
    }
    if (err instanceof AppError) {
        (0, responseHandler_1.errorResponse)(res, err.message, {}, err.statusCode);
        return;
    }
    const message = err instanceof Error ? err.message : "Internal server error";
    (0, responseHandler_1.errorResponse)(res, message, {}, 500);
};
exports.errorHandler = errorHandler;
