import { UserLimit } from '../models/user-limit';

export class InMemoryStore {
  private store = new Map<string, Map<string, UserLimit>>();

  set(userId: string, userLimitId: string, userLimit: UserLimit): void {
    if (!this.store.has(userId)) {
      this.store.set(userId, new Map());
    }
    this.store.get(userId)!.set(userLimitId, userLimit);
  }

  get(userId: string, userLimitId: string): UserLimit | undefined {
    const userLimits = this.store.get(userId);
    return userLimits?.get(userLimitId);
  }

  getUserLimits(userId: string): Map<string, UserLimit> | undefined {
    return this.store.get(userId);
  }

  has(userId: string, userLimitId?: string): boolean {
    if (!userLimitId) {
      return this.store.has(userId);
    }
    const userLimits = this.store.get(userId);
    return userLimits?.has(userLimitId) ?? false;
  }

  delete(userId: string, userLimitId?: string): boolean {
    if (!userLimitId) {
      return this.store.delete(userId);
    }
    const userLimits = this.store.get(userId);
    if (userLimits) {
      const deleted = userLimits.delete(userLimitId);
      if (userLimits.size === 0) {
        this.store.delete(userId);
      }
      return deleted;
    }
    return false;
  }

  clear(): void {
    this.store.clear();
  }

  size(): number {
    let total = 0;
    for (const userLimits of this.store.values()) {
      total += userLimits.size;
    }
    return total;
  }

  getAllUsers(): string[] {
    return Array.from(this.store.keys());
  }

  getAll(): Map<string, Map<string, UserLimit>> {
    return new Map(this.store);
  }
}