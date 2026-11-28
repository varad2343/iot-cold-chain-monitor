import type { SensorData, Status } from '../types';

export interface Finding {
  message: string;
  level: Status;
}

/** Alerts raised by one sensor reading. Limits match the dashboard cards. */
export const evaluateReading = ({ temperature, humidity, shock }: SensorData): Finding[] => {
  const findings: Finding[] = [];
  if (temperature > 8 || temperature < 2) {
    findings.push({ message: `Critical temperature: ${temperature}°C`, level: 'danger' });
  } else if (temperature > 7 || temperature < 3) {
    findings.push({ message: `Warning temperature: ${temperature}°C`, level: 'warning' });
  }
  if (humidity > 70 || humidity < 30) {
    findings.push({ message: `Humidity out of range: ${humidity}%`, level: 'danger' });
  }
  if (shock > 0.8) {
    findings.push({ message: `High shock detected: ${shock}g`, level: 'danger' });
  }
  return findings;
};
