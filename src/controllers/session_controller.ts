import { Request, Response, NextFunction } from "express";
import { EventModel } from "../models/event_model";
import { SessionModel } from "../models/session_model";
import {
  AddEventBody,
  CreateSessionBody,
  SessionEventsQuery,
} from "../types/interfaces";
import { AppError } from "../middleware/error";
import { successResponse } from "../utils/responseHandler";

export const createSession = async (
  req: Request<unknown, unknown, CreateSessionBody>,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const { sessionId, language, metadata, status, startedAt, endedAt } = req.body;

    const session = await SessionModel.findOneAndUpdate(
      { sessionId },
      {
        $setOnInsert: {
          sessionId,
          language,
          metadata,
          status: status ?? "initiated",
          startedAt: startedAt ? new Date(startedAt) : new Date(),
          endedAt: endedAt ?? null,
        },
      },
      {
        upsert: true,
        new: true,
        lean: true,
      },
    );

    successResponse(res, "Session created or already exists", session, 200);
  } catch (error) {
    next(error);
  }
};

export const addSessionEvent = async (
  req: Request<{ sessionId: string }, unknown, AddEventBody>,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const { sessionId } = req.params;
    const { eventId, type, payload, timestamp } = req.body;

    const sessionExists = await SessionModel.exists({ sessionId });
    if (!sessionExists) {
      throw new AppError("Session not found", 404);
    }

    const event = await EventModel.findOneAndUpdate(
      { sessionId, eventId },
      {
        $setOnInsert: {
          sessionId,
          eventId,
          type,
          payload,
          timestamp: timestamp ? new Date(timestamp) : new Date(),
        },
      },
      {
        upsert: true,
        new: true,
        lean: true,
      },
    );

    successResponse(res, "Event created or already exists", event, 200);
  } catch (error) {
    next(error);
  }
};

export const getSessionById = async (
  req: Request<{ sessionId: string }, unknown, unknown, SessionEventsQuery>,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const { sessionId } = req.params;
    const page = Number(req.query.page ?? "1");
    const limit = Number(req.query.limit ?? "10");
    const skip = (page - 1) * limit;

    const session = await SessionModel.findOne({ sessionId }).lean();
    if (!session) {
      throw new AppError("Session not found", 404);
    }

    const [events, totalEvents] = await Promise.all([
      EventModel.find({ sessionId })
        .sort({ timestamp: 1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      EventModel.countDocuments({ sessionId }),
    ]);

    successResponse(
      res,
      "Session fetched successfully",
      {
        session,
        events,
        pagination: {
          page,
          limit,
          totalEvents,
          totalPages: Math.ceil(totalEvents / limit) || 1,
        },
      },
      200,
    );
  } catch (error) {
    next(error);
  }
};

export const completeSession = async (
  req: Request<{ sessionId: string }>,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const { sessionId } = req.params;

    const updated = await SessionModel.findOneAndUpdate(
      { sessionId, status: { $ne: "completed" } },
      {
        $set: {
          status: "completed",
          endedAt: new Date(),
        },
      },
      {
        new: true,
        lean: true,
      },
    );

    if (updated) {
      successResponse(res, "Session completed successfully", updated, 200);
      return;
    }

    const existing = await SessionModel.findOne({ sessionId }).lean();
    if (!existing) {
      throw new AppError("Session not found", 404);
    }

    successResponse(res, "Session already completed", existing, 200);
  } catch (error) {
    next(error);
  }
};
