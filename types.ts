
export type Status = 'safe' | 'warning' | 'danger';

export interface SensorData {
  timestamp: string;
  temperature: number;
  humidity: number;
  shock: number;
}

export interface Alert {
  id: number;
  timestamp: string;
  message: string;
  level: Status;
}

// Fix: Added missing Location type to resolve import error.
export interface Location {
  lat: number;
  lng: number;
}
