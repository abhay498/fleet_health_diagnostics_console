export type Level = 'INFO' | 'WARN' | 'ERROR';

export interface DiagnosticEvent {
  timestamp: string;
  vehicleId: string;
  level: Level;
  code: string;
  message: string;
}

class EventStore {
  private events: DiagnosticEvent[] = [];

  add(event: DiagnosticEvent) {
    this.events.push(event);
  }

  query(filters: { vehicle?: string; level?: Level }) {
    return this.events.filter(e => {
      if (filters.vehicle && e.vehicleId !== filters.vehicle) return false;
      if (filters.level && e.level !== filters.level) return false;
      return true;
    });
  }
}

export const eventStore = new EventStore();
