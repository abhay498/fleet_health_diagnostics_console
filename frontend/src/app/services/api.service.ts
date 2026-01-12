import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface DiagnosticEvent {
  timestamp: string;
  vehicleId: string;
  level: string;
  code: string;
  message: string;
}

@Injectable({ providedIn: 'root' })
export class ApiService {
  private baseUrl = 'http://localhost:3000';

  constructor(private http: HttpClient) {}

  getEvents(vehicleId?: string) {
  const url = vehicleId
    ? `${this.baseUrl}/events?vehicle=${vehicleId}`
    : `${this.baseUrl}/events`;

  return this.http.get<DiagnosticEvent[]>(url);
  }
}
