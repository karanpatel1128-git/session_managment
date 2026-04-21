# Design Notes: Conversation Session Service

## 1) How did you ensure idempotency?
- **Session creation (`POST /sessions`)** uses `findOneAndUpdate` with `upsert: true` and `$setOnInsert`.
- If the same `sessionId` request arrives multiple times, only one document is inserted; later requests return the same existing session.
- **Event creation (`POST /sessions/:sessionId/events`)** uses `findOneAndUpdate` keyed by `{ sessionId, eventId }` with `upsert: true` + `$setOnInsert`.
- Events are immutable by design because only insert-once semantics are used.
- **Complete session (`POST /sessions/:sessionId/complete`)** is idempotent: if already completed, the API returns the existing completed session state.

## 2) How does your design behave under concurrent requests?
- Concurrency-sensitive writes are handled by **single atomic MongoDB operations** rather than check-then-insert flows.
- Unique indexes enforce database-level correctness if multiple requests race at the same time.
- `findOneAndUpdate + upsert + setOnInsert` removes race windows where duplicates could be created.
- In concurrent duplicate event/session requests, one insert wins and others read back existing data.

## 3) What MongoDB indexes did you choose and why?
- **`sessionId` unique** on sessions:
  - Guarantees one logical session record per external session id.
  - Supports fast exact session lookup.
- **`{ sessionId, eventId }` unique compound** on events:
  - Guarantees event id uniqueness within a session.
  - Enables idempotent event ingestion safely.
- **`{ sessionId, timestamp }` compound** on events:
  - Optimizes ordered event fetch (`sort by timestamp asc`) for paginated reads.

## 4) How would you scale this system for millions of sessions per day?
- Introduce **horizontal stateless API scaling** behind a load balancer.
- Use **MongoDB replica set/sharding**:
  - Shard events by `sessionId` (or hashed sessionId) to distribute write load.
- Add **queue-based ingestion** (Kafka/RabbitMQ/SQS) for burst smoothing and back-pressure.
- Add **Redis** for hot session/event metadata caching and pagination accelerators.
- Use **observability stack** (metrics, tracing, structured logs, alerts) for SLO-driven operations.
- Add **data lifecycle policies** (TTL/archive strategy) for long-term storage control.

## 5) What did you intentionally keep out of scope, and why?
- **Authentication/authorization**: excluded to keep focus on core session-event ingestion semantics.
- **Multi-tenant isolation and RBAC**: deferred until tenant model is finalized.
- **Advanced retry orchestration / DLQ pipelines**: not required for baseline CRUD/idempotency delivery.
- **Realtime push layer (WebSocket/SSE)**: not necessary for core API correctness.
- **Complex analytics projections**: can be added later using stream processing or read-optimized stores.

This scope keeps the implementation focused, correct, and production-extendable while demonstrating strong backend fundamentals.
