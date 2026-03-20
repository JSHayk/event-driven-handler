import { UserLimitService } from '../services/userLimit.service';
import { 
  UserLimitEvent,
  UserLimitCreatedEvent,
  UserLimitProgressChangedEvent,
  UserLimitResetEvent
} from '../types/events';

export class UserLimitHandler {
  constructor(private userLimitService: UserLimitService) {}

  handleUserLimitEvent(event: UserLimitEvent): void {
    try {
      switch (event.type) {
        case 'USER_LIMIT_CREATED':
          this.handleUserLimitCreated(event as UserLimitCreatedEvent);
          break;
        
        case 'USER_LIMIT_PROGRESS_CHANGED':
          this.handleUserLimitProgressChanged(event as UserLimitProgressChangedEvent);
          break;
        
        case 'USER_LIMIT_RESET':
          this.handleUserLimitReset(event as UserLimitResetEvent);
          break;
        
        default:
          console.warn(`Unknown event type: ${(event as any).type}`);
      }
    } catch (error) {
      console.error(`Error handling event ${event.eventId}:`, error);
    }
  }

  private handleUserLimitCreated(event: UserLimitCreatedEvent): void {
    this.userLimitService.createUserLimit(event);
  }

  private handleUserLimitProgressChanged(event: UserLimitProgressChangedEvent): void {
    this.userLimitService.updateProgress(event);
  }

  private handleUserLimitReset(event: UserLimitResetEvent): void {
    this.userLimitService.resetProgress(event);
  }
}