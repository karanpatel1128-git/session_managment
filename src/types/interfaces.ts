export type SessionStatus = "initiated" | "active" | "completed" | "failed";
export type EventType = "user_speech" | "bot_speech" | "system";

export interface IConversationSession {
  sessionId: string;
  status: SessionStatus;
  language: string;
  startedAt: Date;
  endedAt: Date | null;
  metadata?: Record<string, unknown>;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface IConversationEvent {
  eventId: string;
  sessionId: string;
  type: EventType;
  payload: Record<string, unknown>;
  timestamp: Date;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface CreateSessionBody {
  sessionId: string;
  status?: SessionStatus;
  language: string;
  startedAt?: Date;
  endedAt?: Date | null;
  metadata?: Record<string, unknown>;
}

export interface AddEventBody {
  eventId: string;
  type: EventType;
  payload: Record<string, unknown>;
  timestamp?: Date;
}

export interface SessionEventsQuery {
  page?: string;
  limit?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}
