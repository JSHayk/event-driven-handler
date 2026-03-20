import { InMemoryStore } from './store/inMemory.store';
import { UserLimitService } from './services/userLimit.service';
import { UserLimitHandler } from './handlers/userLimit.handler';
import { BaseEvent, UserLimitEvent, KinesisRecord } from './types/events';

// Initialize dependencies
const store = new InMemoryStore();
const userLimitService = new UserLimitService(store);
const userLimitHandler = new UserLimitHandler(userLimitService);

// Kinesis handler function
export const kinesisHandler = (records: KinesisRecord[]): void => {
  for (const record of records) {
    try {
      const eventData = Buffer.from(record.kinesis.data, 'base64').toString('utf-8');
      const event: BaseEvent = JSON.parse(eventData);

      if (isUserLimitEvent(event)) {
        userLimitHandler.handleUserLimitEvent(event as UserLimitEvent);
      }
    } catch (error) {
      console.error('Error processing record:', error);
    }
  }
};

// Simple event processor for testing with JSON events
export const processEvents = (events: BaseEvent[]): void => {
  for (const event of events) {
    try {
      if (isUserLimitEvent(event)) {
        userLimitHandler.handleUserLimitEvent(event as UserLimitEvent);
      }
    } catch (error) {
      console.error(`Error processing event ${event.eventId}:`, error);
    }
  }
};

// Type guard to check if event is a user limit event
function isUserLimitEvent(event: BaseEvent): boolean {
  return [
    'USER_LIMIT_CREATED',
    'USER_LIMIT_PROGRESS_CHANGED',
    'USER_LIMIT_RESET'
  ].includes(event.type);
}

// Export services for external access
export { store, userLimitService, userLimitHandler };

// Example usage with the provided events.json
if (require.main === module) {
  const fs = require('fs');
  const path = require('path');
  
  try {
    const eventsPath = path.join(__dirname, '../events.json');
    const eventsData = fs.readFileSync(eventsPath, 'utf-8');
    const events: BaseEvent[] = JSON.parse(eventsData);
    
    console.log('=== Processing events from events.json ===');
    processEvents(events);
    
    console.log('\n=== Final state ===');
    const allLimits = userLimitService.getAllUserLimits();
    let totalLimits = 0;
    
    allLimits.forEach((userLimits, userId) => {
      totalLimits += userLimits.size;
    });
    
    console.log(`Total user limits: ${totalLimits}`);
    
    allLimits.forEach((userLimits, userId) => {
      console.log(`\nUser ${userId}:`);
      userLimits.forEach((limit, userLimitId) => {
        console.log(`  ${limit.type} ${limit.period}: ${limit.progress}/${limit.value} (${limit.status})`);
      });
    });
  } catch (error) {
    console.error('Error running example:', error);
  }
}