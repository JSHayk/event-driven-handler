# Event-Driven User Limit Handler

A TypeScript implementation of an event-driven handler that processes AWS Kinesis events and maintains UserLimit entities.

## Quick Start

```bash
npm install
npm run dev
```

This will process the events from `events.json` and display the results.

## Architecture

```
src/
├── handlers/userLimit.handler.ts    # Event routing and handling
├── services/userLimit.service.ts    # Business logic
├── models/user-limit.ts             # UserLimit entity
├── store/inMemory.store.ts          # In-memory storage
├── types/events.ts                  # Event type definitions
└── index.ts                         # Main entry point
```

## Features

- Processes `USER_LIMIT_CREATED`, `USER_LIMIT_PROGRESS_CHANGED`, and `USER_LIMIT_RESET` events
- Maintains multiple limits per user in memory
- Clean, modular architecture ready for database integration
- Full TypeScript implementation with proper error handling