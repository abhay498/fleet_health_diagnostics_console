import { DiagnosticEvent, Level } from '../store/event.store';

const LOG_REGEX =
  /^\[(.+?)\] \[VEHICLE_ID:(.+?)\] \[(INFO|WARN|ERROR)\] \[CODE:(.+?)\] \[(.+?)\]$/;

export function parseLogLine(line: string): DiagnosticEvent {
  const match = line.match(LOG_REGEX);
  if (!match) {
    throw new Error(`Invalid log format: ${line}`);
  }

  const timestamp = match[1]!;
  const vehicleId = match[2]!;
  const level = match[3]!;
  const code = match[4]!;
  const message = match[5]!;


  return {
    timestamp: new Date(timestamp).toISOString(),
    vehicleId,
    level: level as Level,
    code,
    message
  };
}
