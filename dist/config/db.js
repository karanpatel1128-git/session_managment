"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.connectDatabase = exports.pool = void 0;
const dotenv_1 = __importDefault(require("dotenv"));
const mongoose_1 = __importDefault(require("mongoose"));
dotenv_1.default.config();
const mongoUri = process.env.MONGO_URI;
exports.pool = null;
const connectDatabase = async () => {
    if (!mongoUri) {
        throw new Error("MONGO_URI is missing in environment variables");
    }
    try {
        await mongoose_1.default.connect(mongoUri);
        console.log("Database connected successfully");
    }
    catch (error) {
        console.error("Database connection error:", error);
        process.exit(1);
    }
};
exports.connectDatabase = connectDatabase;
