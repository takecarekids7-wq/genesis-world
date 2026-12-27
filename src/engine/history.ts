import { HistoryEvent } from '../types';

export class HistoryEngine {
  private events: HistoryEvent[] = [];

  constructor(initialEvents: HistoryEvent[] = []) {
    this.events = initialEvents;
  }

  public addEvent(event: HistoryEvent): void {
    this.events.unshift(event); // most recent first
    if (this.events.length > 500) {
      this.events.pop();
    }
  }

  public getEvents(): HistoryEvent[] {
    return this.events;
  }

  public clear(): void {
    this.events = [];
  }
}
