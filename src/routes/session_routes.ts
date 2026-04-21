import { Router } from "express";
import {
  addSessionEvent,
  completeSession,
  createSession,
  getSessionById,
} from "../controllers/session_controller";
import {
  handleValidationErrors,
  validateAddEvent,
  validateCreateSession,
  validateSessionIdParam,
  validateSessionQuery,
} from "../validators/session_validator";

const router = Router();

router.post("/sessions", validateCreateSession, handleValidationErrors, createSession);
router.post(
  "/sessions/:sessionId/events",
  validateAddEvent,
  handleValidationErrors,
  addSessionEvent,
);
router.get(
  "/sessions/:sessionId",
  validateSessionIdParam,
  validateSessionQuery,
  handleValidationErrors,
  getSessionById,
);
router.post(
  "/sessions/:sessionId/complete",
  validateSessionIdParam,
  handleValidationErrors,
  completeSession,
);

export default router;
