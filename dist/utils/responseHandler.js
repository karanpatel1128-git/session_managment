"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorResponse = exports.successResponse = exports.sendResponse = void 0;
const sendResponse = (res, success, message, data, statusCode = 200) => {
    return res.status(statusCode).json({
        success,
        message,
        data,
    });
};
exports.sendResponse = sendResponse;
const successResponse = (res, message, data, statusCode = 200) => {
    return (0, exports.sendResponse)(res, true, message, data, statusCode);
};
exports.successResponse = successResponse;
const errorResponse = (res, message, data = {}, statusCode = 500) => {
    return (0, exports.sendResponse)(res, false, message, data, statusCode);
};
exports.errorResponse = errorResponse;
