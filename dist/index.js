"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
const express_1 = __importDefault(require("express"));
const db_1 = require("./config/db");
const error_1 = require("./middleware/error");
const session_routes_1 = __importDefault(require("./routes/session_routes"));
const responseHandler_1 = require("./utils/responseHandler");
dotenv_1.default.config();
const app = (0, express_1.default)();
const port = Number(process.env.PORT ?? 5000);
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
app.get("/health", (_req, res) => {
    (0, responseHandler_1.successResponse)(res, "Service is healthy", {
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
    });
});
app.use("/", session_routes_1.default);
app.use(error_1.notFoundHandler);
app.use(error_1.errorHandler);
const bootstrap = async () => {
    await (0, db_1.connectDatabase)();
    app.listen(port, () => {
        console.log(`Server running on port ${port}`);
    });
};
void bootstrap();
