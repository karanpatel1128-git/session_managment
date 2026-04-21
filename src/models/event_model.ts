import mongoose, { Schema } from "mongoose";
import { IConversationEvent } from "../types/interfaces";

const eventSchema = new Schema<IConversationEvent>(
  {
    eventId: {
      type: String,
      required: true,
      trim: true,
    },
    sessionId: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },
    type: {
      type: String,
      enum: ["user_speech", "bot_speech", "system"],
      required: true,
    },
    payload: {
      type: Schema.Types.Mixed,
      required: true,
    },
    timestamp: {
      type: Date,
      required: true,
      default: Date.now,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

eventSchema.index(
  { sessionId: 1, eventId: 1 },
  { unique: true, name: "uniq_session_event" },
);
eventSchema.index(
  { sessionId: 1, timestamp: 1 },
  { name: "idx_session_timestamp" },
);

export const EventModel = mongoose.model<IConversationEvent>("ConversationEvent", eventSchema);
