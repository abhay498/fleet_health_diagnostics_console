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

  getEvents(): Observable<DiagnosticEvent[]> {
    return this.http.get<DiagnosticEvent[]>(`${this.baseUrl}/events`);
  }
}
