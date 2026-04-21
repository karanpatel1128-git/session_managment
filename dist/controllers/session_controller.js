"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.completeSession = exports.getSessionById = exports.addSessionEvent = exports.createSession = void 0;
const event_model_1 = require("../models/event_model");
const session_model_1 = require("../models/session_model");
const error_1 = require("../middleware/error");
const responseHandler_1 = require("../utils/responseHandler");
const createSession = async (req, res, next) => {
    try {
        const { sessionId, language, metadata, status, startedAt, endedAt } = req.body;
        const session = await session_model_1.SessionModel.findOneAndUpdate({ sessionId }, {
            $setOnInsert: {
                sessionId,
                language,
                metadata,
                status: status ?? "initiated",
                startedAt: startedAt ? new Date(startedAt) : new Date(),
                endedAt: endedAt ?? null,
            },
        }, {
            upsert: true,
            new: true,
            lean: true,
        });
        (0, responseHandler_1.successResponse)(res, "Session created or already exists", session, 200);
    }
    catch (error) {
        next(error);
    }
};
exports.createSession = createSession;
const addSessionEvent = async (req, res, next) => {
    try {
        const { sessionId } = req.params;
        const { eventId, type, payload, timestamp } = req.body;
        const sessionExists = await session_model_1.SessionModel.exists({ sessionId });
        if (!sessionExists) {
            throw new error_1.AppError("Session not found", 404);
        }
        const event = await event_model_1.EventModel.findOneAndUpdate({ sessionId, eventId }, {
            $setOnInsert: {
                sessionId,
                eventId,
                type,
                payload,
                timestamp: timestamp ? new Date(timestamp) : new Date(),
            },
        }, {
            upsert: true,
            new: true,
            lean: true,
        });
        (0, responseHandler_1.successResponse)(res, "Event created or already exists", event, 200);
    }
    catch (error) {
        next(error);
    }
};
exports.addSessionEvent = addSessionEvent;
const getSessionById = async (req, res, next) => {
    try {
        const { sessionId } = req.params;
        const page = Number(req.query.page ?? "1");
        const limit = Number(req.query.limit ?? "10");
        const skip = (page - 1) * limit;
        const session = await session_model_1.SessionModel.findOne({ sessionId }).lean();
        if (!session) {
            throw new error_1.AppError("Session not found", 404);
        }
        const [events, totalEvents] = await Promise.all([
            event_model_1.EventModel.find({ sessionId })
                .sort({ timestamp: 1 })
                .skip(skip)
                .limit(limit)
                .lean(),
            event_model_1.EventModel.countDocuments({ sessionId }),
        ]);
        (0, responseHandler_1.successResponse)(res, "Session fetched successfully", {
            session,
            events,
            pagination: {
                page,
                limit,
                totalEvents,
                totalPages: Math.ceil(totalEvents / limit) || 1,
            },
        }, 200);
    }
    catch (error) {
        next(error);
    }
};
exports.getSessionById = getSessionById;
const completeSession = async (req, res, next) => {
    try {
        const { sessionId } = req.params;
        const updated = await session_model_1.SessionModel.findOneAndUpdate({ sessionId, status: { $ne: "completed" } }, {
            $set: {
                status: "completed",
                endedAt: new Date(),
            },
        }, {
            new: true,
            lean: true,
        });
        if (updated) {
            (0, responseHandler_1.successResponse)(res, "Session completed successfully", updated, 200);
            return;
        }
        const existing = await session_model_1.SessionModel.findOne({ sessionId }).lean();
        if (!existing) {
            throw new error_1.AppError("Session not found", 404);
        }
        (0, responseHandler_1.successResponse)(res, "Session already completed", existing, 200);
    }
    catch (error) {
        next(error);
    }
};
exports.completeSession = completeSession;
