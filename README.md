


Fleet Health & Diagnostics Console

Overview

This project is a minimal full-stack diagnostics console for connected vehicles.
It demonstrates end-to-end data flow, clean backend design, and a modern Angular 20 frontend.

The project builds on an initial MVP and adds aggregation and filtering.

![](https://github.com/abhay498/fleet_health_diagnostics_console/raw/main/frontend_events_dashboard_gif_file.gif)

![Backend Events API](https://github.com/abhay498/fleet_health_diagnostics_console/raw/main/backend_events_api_response.png)

![](https://github.com/abhay498/fleet_health_diagnostics_console/raw/main/frontend_events_dashboard.png)

Tech Stack

Backend
Node.js
TypeScript
Express.js

Frontend
Angular 20 (standalone components)
RxJS (HttpClient)
HTML/CSS (minimal styling)

How to Run

Backend
cd backend
npm install
npm run dev

Open:
http://localhost:3000/events

Frontend
cd frontend
npm install
npm start

Open:
http://localhost:4200

Customer / Business Requirements

The following requirements were identified and implemented:

1. Ingest and parse vehicle diagnostic logs
2. Store diagnostic events in a structured format
3. Expose diagnostic data via a REST API
4. Support querying and filtering of events
5. Provide aggregated diagnostic insights
6. Display data in a frontend dashboard
7. Offer at least two different views of the same data

Backend Concept
Architecture
backend/src
 ├─ parser/        → log parsing
 ├─ store/         → domain model + storage
 ├─ routes/        → HTTP APIs
 └─ server.ts      → application bootstrap

Key Components

Log Parser
Parses raw log strings using regex
Extracts timestamp, vehicle ID, severity, code, and message

In-Memory Store
Holds parsed events in memory
Provides query support for filtering and aggregation

REST APIs

GET /events
Supports query filtering (e.g. ?vehicle=1234)

GET /metrics/errors-per-vehicle
Aggregated count of ERROR-level events per vehicle

Design Decisions

In-memory storage for simplicity and speed
Clear separation between parsing, storage, and HTTP layers
Aggregation logic isolated from request handling

Frontend Concept

Architecture

frontend/src/app
 ├─ services/
 │   └─ api.service.ts
 ├─ app.component.ts
 ├─ app.config.ts
 └─ main.ts

State Management

Local component state
Data fetched via Angular HttpClient (Observables)
No global store (NgRx) to keep scope minimal

Frontend Views

View 1 — Raw Events Table
Displays all diagnostic events
Columns: time, vehicle ID, level, code, message

View 2 — Aggregated Summary
Text-based summary: Errors per vehicle
Derived from the same underlying event data
This satisfies the requirement:
"Offer at least two different views on the same data."

Filtering Support

Vehicle ID Filter
Frontend input allows filtering by Vehicle ID

Triggers backend query:
GET /events?vehicle=1234
This fulfills the search & filtering requirement.

Critical Vehicle Definition
A vehicle is considered critical if it has at least one ERROR-level diagnostic event.
This definition is used consistently in aggregation logic and documentation.

Screenshots
backend_events_api_response.png — Backend /events API output
frontend_events_dashboard.png — Frontend dashboard with table, summary, and filter
