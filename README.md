# Conversation Session Service

## Overview
Conversation Session Service is a backend service for a Voice AI platform.  
Each incoming call creates (or reuses) a conversation session, and all conversation events are stored in order for reliable retrieval and analytics.

## Features
- Create / upsert session
- Add immutable events
- Get session with paginated events
- Complete session
- Idempotent APIs
- Concurrency-safe writes
- MongoDB indexing
- Clean TypeScript architecture

## Tech Stack
- Node.js
- Express.js
- TypeScript
- MongoDB
- Mongoose

## Project Structure
```text
.
├── src/
│   ├── config/
│   │   └── db.ts
│   ├── controllers/
│   │   └── session_controller.ts
│   ├── middleware/
│   │   └── error.ts
│   ├── models/
│   │   ├── event_model.ts
│   │   └── session_model.ts
│   ├── routes/
│   │   └── session_routes.ts
│   ├── types/
│   │   └── interfaces.ts
│   ├── utils/
│   │   └── responseHandler.ts
│   ├── validators/
│   │   └── session_validator.ts
│   └── index.ts
├── .env
├── package.json
├── tsconfig.json
├── README.md
└── DESIGN.md
```

## Installation
```bash
npm install
```

## Environment Variables
Create a `.env` file:

```env
MONGO_URI=mongodb://127.0.0.1:27017/conversation_service_db
PORT=5000
NODE_ENV=development
```

## Run Project
```bash
npm run dev
```

## Build
```bash
npm run build
```

## Production Run
```bash
npm start
```

## API Endpoints
- `POST /sessions`
- `POST /sessions/:sessionId/events`
- `GET /sessions/:sessionId?page=1&limit=10`
- `POST /sessions/:sessionId/complete`
- `GET /health`

## Sample Request / Response
### Create Session
Request:
```http
POST /sessions
Content-Type: application/json
```

```json
{
  "sessionId": "CALL_1001",
  "language": "en",
  "metadata": {
    "customerName": "Rahul",
    "source": "ivr"
  }
}
```

Response:
```json
{
  "success": true,
  "message": "Session created or already exists",
  "data": {
    "sessionId": "CALL_1001",
    "status": "initiated",
    "language": "en",
    "startedAt": "2026-01-01T10:00:00.000Z",
    "endedAt": null,
    "metadata": {
      "customerName": "Rahul",
      "source": "ivr"
    }
  }
}
```

## Assumptions Made
- `sessionId` is provided by an external upstream system.
- `eventId` is unique within a session.
- Authentication/authorization is out of scope.
- MongoDB is available in local development.

## Future Improvements
- Authentication and authorization
- Redis caching layer
- Rate limiting and abuse protection
- WebSocket-based realtime updates
- Queue-based async processing
- Monitoring, tracing, and alerting
