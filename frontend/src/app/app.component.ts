import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService, DiagnosticEvent } from './services/api.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <h2>Diagnostics Events</h2>

	<label>
	  Vehicle ID:
	  <input
		type="text"
		[(ngModel)]="vehicleFilter"
		(input)="loadEvents()"
		placeholder="e.g. 1234"
	  />
	</label>

    <table border="1" cellpadding="6">
      <tr>
        <th>Time</th>
        <th>Vehicle</th>
        <th>Level</th>
        <th>Code</th>
        <th>Message</th>
      </tr>
      <tr *ngFor="let e of events">
        <td>{{ e.timestamp }}</td>
        <td>{{ e.vehicleId }}</td>
        <td>{{ e.level }}</td>
        <td>{{ e.code }}</td>
        <td>{{ e.message }}</td>
      </tr>
    </table>
	
    <h3>Errors per vehicle</h3>
    <ul>
      <li *ngFor="let item of getErrorsPerVehicle()">
        Vehicle {{ item.vehicleId }} → {{ item.errorCount }} errors
      </li>
    </ul>
  `
})
export class AppComponent implements OnInit {
  events: DiagnosticEvent[] = [];
  vehicleFilter = '';
  constructor(private api: ApiService) {}

  ngOnInit() {
    this.loadEvents();
  }

  
  getErrorsPerVehicle() {
    const counts: Record<string, number> = {};

    this.events.forEach(e => {
      if (e.level === 'ERROR') {
        counts[e.vehicleId] = (counts[e.vehicleId] || 0) + 1;
      }
    });

    return Object.entries(counts).map(([vehicleId, errorCount]) => ({
      vehicleId,
      errorCount
    }));
  }
  
  loadEvents() {
    this.api.getEvents(this.vehicleFilter || undefined)
      .subscribe(data => {
        this.events = data;
      });
  }

}
