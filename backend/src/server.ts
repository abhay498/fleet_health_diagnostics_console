import express from 'express';
import eventsRoute from './routes/events.route';
import { parseLogLine } from './parser/log.parser';
import { eventStore } from './store/event.store';
import metricsRoute from './routes/metrics.route';

const app = express();

// CORS (required for Angular)
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  next();
});

app.use(express.json());

// Seed log data
const logs = [
  '[2025-07-24 14:21:08] [VEHICLE_ID:1234] [ERROR] [CODE:U0420] [Steering angle sensor malfunction]',
  '[2025-07-24 14:21:10] [VEHICLE_ID:5678] [WARN] [CODE:P0300] [Random misfire detected]',
  '[2025-07-24 14:22:05] [VEHICLE_ID:1234] [INFO] [CODE:EVT01] [Diagnostic check completed]',
  '[2025-07-24 14:23:10] [VEHICLE_ID:1234] [ERROR] [CODE:U0100] [Lost communication with ECU]'
];

logs.forEach(line => eventStore.add(parseLogLine(line)));

app.use('/events', eventsRoute);
app.use('/metrics', metricsRoute);

app.listen(3000, () => {
  console.log('Backend MVP running on http://localhost:3000');
});
