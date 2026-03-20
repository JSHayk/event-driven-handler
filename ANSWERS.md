# Assignment Questions & Answers

## 1. What did you like/dislike about the task? How can it improve?

**Liked:**
- Clear requirements and well-structured problem
- Good balance between simplicity and real-world complexity
- Event-driven architecture is practical and scalable
- Sample data provided made testing straightforward

**Could improve:**
- More specific guidance on edge cases (duplicate events, out-of-order processing)
- Clarification on whether multiple limits per user should be supported (I implemented this based on the sample data)
- Examples of expected error handling behavior

## 2. If storing in DB:

**Which DB would you choose?**
PostgreSQL

**Why?**
- ACID compliance for financial data consistency
- Strong JSON support for flexible event storage
- Excellent performance for both transactional and analytical queries
- Mature ecosystem with good TypeScript/Node.js support
- Built-in support for complex queries and aggregations

**What tasks are needed to implement it?**
1. Create database schema with tables for user_limits and events
2. Implement database connection and migration system
3. Replace InMemoryStore with PostgreSQL-backed store
4. Add connection pooling and error handling
5. Implement proper indexing strategy (userId, userLimitId, timestamps)
6. Add database transaction support for consistency
7. Consider event sourcing table for audit trail

## 3. Suggested API to return UserLimit:

**Endpoints:**
```
GET /users/{userId}/limits
GET /users/{userId}/limits/{userLimitId}
GET /users/{userId}/limits?type=DEPOSIT&status=ACTIVE
```

**Request/Response format:**
```typescript
// GET /users/{userId}/limits
Response: {
  userId: string;
  limits: UserLimit[];
  totalCount: number;
}

// GET /users/{userId}/limits/{userLimitId}
Response: UserLimit | { error: "Not found" }

// Query parameters for filtering
?type=DEPOSIT&status=ACTIVE&period=DAY
```

## 4. How would you make this reusable for similar cases?

**Generic Event Handler Framework:**
1. **Abstract Event Handler**: Create base classes for event processing
2. **Plugin Architecture**: Allow registration of different event types and handlers
3. **Configurable Storage**: Interface-based storage that supports multiple backends
4. **Event Schema Validation**: JSON schema validation for different event types
5. **Middleware Pipeline**: Pre/post processing hooks for logging, metrics, validation
6. **Configuration-Driven**: YAML/JSON config for event routing and handler mapping

**Example Structure:**
```typescript
interface EventHandler<T> {
  canHandle(eventType: string): boolean;
  handle(event: T): Promise<void>;
}

class EventProcessor {
  registerHandler<T>(handler: EventHandler<T>): void;
  process(events: BaseEvent[]): Promise<void>;
}
```

This would allow easy extension for other domains like user sessions, payment limits, or any state-driven entity management.