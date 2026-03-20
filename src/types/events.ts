export interface BaseEvent {
  aggregateId: string;
  context: Record<string, any>;
  createdAt: number;
  eventId: string;
  sequenceNumber: number;
  source: string;
  type: string;
}

export interface UserLimitCreatedEvent extends BaseEvent {
  type: 'USER_LIMIT_CREATED';
  payload: {
    activeFrom: number;
    brandId: string;
    currencyCode: string;
    nextResetTime?: number;
    period: string;
    status: string;
    type: string;
    userId: string;
    userLimitId: string;
    value: string;
  };
}

export interface UserLimitProgressChangedEvent extends BaseEvent {
  type: 'USER_LIMIT_PROGRESS_CHANGED';
  payload: {
    amount: string;
    brandId: string;
    currencyCode: string;
    nextResetTime?: number;
    previousProgress: string;
    remainingAmount: string;
    userId: string;
    userLimitId: string;
  };
}

export interface UserLimitResetEvent extends BaseEvent {
  type: 'USER_LIMIT_RESET';
  payload: {
    brandId: string;
    currencyCode: string;
    nextResetTime?: number;
    period: string;
    resetAmount: string;
    resetPercentage: string;
    type: string;
    unusedAmount: string;
    userId: string;
    userLimitId: string;
  };
}

export type UserLimitEvent = 
  | UserLimitCreatedEvent 
  | UserLimitProgressChangedEvent 
  | UserLimitResetEvent;

export interface KinesisRecord {
  data: string;
  eventSource: string;
  eventSourceARN: string;
  kinesis: {
    data: string;
    kinesisSchemaVersion: string;
    partitionKey: string;
    sequenceNumber: string;
  };
}