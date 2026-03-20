import { UserLimit, LimitStatus, LimitPeriod, LimitType } from '../models/user-limit';
import { InMemoryStore } from '../store/inMemory.store';
import { 
  UserLimitCreatedEvent, 
  UserLimitProgressChangedEvent, 
  UserLimitResetEvent 
} from '../types/events';

export class UserLimitService {
  constructor(private store: InMemoryStore) {}

  createUserLimit(event: UserLimitCreatedEvent): UserLimit {
    const { payload } = event;
    
    const userLimit: UserLimit = {
      activeFrom: payload.activeFrom,
      brandId: payload.brandId,
      currencyCode: payload.currencyCode,
      nextResetTime: payload.nextResetTime,
      period: payload.period as LimitPeriod,
      progress: '0', // Initialize progress to 0
      status: payload.status as LimitStatus,
      type: payload.type as LimitType,
      userId: payload.userId,
      userLimitId: payload.userLimitId,
      value: payload.value,
      createdAt: event.createdAt,
    };

    this.store.set(payload.userId, payload.userLimitId, userLimit);
    return userLimit;
  }

  updateProgress(event: UserLimitProgressChangedEvent): UserLimit | null {
    const { payload } = event;
    const existingLimit = this.store.get(payload.userId, payload.userLimitId);
    
    if (!existingLimit) {
      console.warn(`UserLimit not found for userId: ${payload.userId}, userLimitId: ${payload.userLimitId}`);
      return null;
    }

    // Calculate new progress based on remaining amount
    const remainingAmount = parseFloat(payload.remainingAmount);
    const totalValue = parseFloat(existingLimit.value);
    const newProgress = (totalValue - remainingAmount).toString();

    const updatedLimit: UserLimit = {
      ...existingLimit,
      progress: newProgress,
      nextResetTime: payload.nextResetTime || existingLimit.nextResetTime,
    };

    this.store.set(payload.userId, payload.userLimitId, updatedLimit);
    return updatedLimit;
  }

  resetProgress(event: UserLimitResetEvent): UserLimit | null {
    const { payload } = event;
    const existingLimit = this.store.get(payload.userId, payload.userLimitId);
    
    if (!existingLimit) {
      console.warn(`UserLimit not found for userId: ${payload.userId}, userLimitId: ${payload.userLimitId}`);
      return null;
    }

    const resetLimit: UserLimit = {
      ...existingLimit,
      progress: '0', // Reset progress to 0
      nextResetTime: payload.nextResetTime || existingLimit.nextResetTime,
    };

    this.store.set(payload.userId, payload.userLimitId, resetLimit);
    return resetLimit;
  }

  getUserLimit(userId: string, userLimitId: string): UserLimit | undefined {
    return this.store.get(userId, userLimitId);
  }

  getUserLimits(userId: string): Map<string, UserLimit> | undefined {
    return this.store.getUserLimits(userId);
  }

  getAllUserLimits(): Map<string, Map<string, UserLimit>> {
    return this.store.getAll();
  }
}