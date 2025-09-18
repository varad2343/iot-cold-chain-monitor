
import { useState, useEffect } from 'react';
import type { SensorData, Alert, Status } from '../types';

const MAX_HISTORY_LENGTH = 50;

export const useSensorData = () => {
  const [currentData, setCurrentData] = useState<SensorData>({
    timestamp: new Date().toLocaleTimeString(),
    temperature: 4.5,
    humidity: 55.0,
    shock: 0.1,
  });
  const [history, setHistory] = useState<SensorData[]>([]);
  const [alerts, setAlerts] = useState<Alert[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentData(prevData => {
        const now = new Date();
        const newTimestamp = now.toLocaleTimeString();

        // Simulate small fluctuations
        let newTemp = prevData.temperature + (Math.random() - 0.5) * 0.2;
        let newHumidity = prevData.humidity + (Math.random() - 0.5) * 1;
        let newShock = Math.max(0, prevData.shock + (Math.random() - 0.6) * 0.2);

        // Randomly trigger a more significant event
        if (Math.random() < 0.05) { // 5% chance each interval
            const eventType = Math.floor(Math.random() * 3);
            if (eventType === 0) { // Temperature spike
                newTemp = Math.random() > 0.5 ? 9.5 : 0.5;
            } else if (eventType === 1) { // Humidity spike
                newHumidity = Math.random() > 0.5 ? 80 : 20;
            } else { // Shock event
                newShock = 1.5;
            }
        }
        
        // Clamp values to realistic ranges
        newTemp = parseFloat(newTemp.toFixed(2));
        newHumidity = parseFloat(newHumidity.toFixed(2));
        newShock = parseFloat(newShock.toFixed(2));

        const newData: SensorData = {
          timestamp: newTimestamp,
          temperature: newTemp,
          humidity: newHumidity,
          shock: newShock,
        };

        // Check for alerts
        const newAlerts: Alert[] = [];
        if (newTemp > 8 || newTemp < 2) {
            newAlerts.push({ id: Date.now(), timestamp: newTimestamp, message: `Critical temperature: ${newTemp}°C`, level: 'danger' });
        } else if (newTemp > 7 || newTemp < 3) {
            newAlerts.push({ id: Date.now(), timestamp: newTimestamp, message: `Warning temperature: ${newTemp}°C`, level: 'warning' });
        }

        if (newShock > 0.8) {
            newAlerts.push({ id: Date.now() + 1, timestamp: newTimestamp, message: `High shock detected: ${newShock}g`, level: 'danger' });
        }
        
        if (newAlerts.length > 0) {
            setAlerts(prev => [...newAlerts, ...prev].slice(0, 20));
        }

        // Update history
        setHistory(prev => [...prev, newData].slice(-MAX_HISTORY_LENGTH));

        return newData;
      });
    }, 2000); // Update every 2 seconds

    // eslint-disable-next-line react-hooks/exhaustive-deps
    return () => clearInterval(interval);
  }, []);

  return { currentData, history, alerts };
};
