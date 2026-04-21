import mongoose, { Schema } from "mongoose";
import { IConversationSession } from "../types/interfaces";

const sessionSchema = new Schema<IConversationSession>(
  {
    sessionId: {
      type: String,
      required: true,
      unique: true,
      index: true,
      trim: true,
    },
    status: {
      type: String,
      enum: ["initiated", "active", "completed", "failed"],
      default: "initiated",
      required: true,
    },
    language: {
      type: String,
      required: true,
      trim: true,
    },
    startedAt: {
      type: Date,
      required: true,
      default: Date.now,
    },
    endedAt: {
      type: Date,
      default: null,
    },
    metadata: {
      type: Schema.Types.Mixed,
      required: false,
      default: undefined,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

sessionSchema.index({ sessionId: 1 }, { unique: true, name: "uniq_session_id" });

export const SessionModel = mongoose.model<IConversationSession>("ConversationSession", sessionSchema);
