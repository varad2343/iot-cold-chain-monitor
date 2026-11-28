
import { useState, useEffect, useRef } from 'react';
import type { SensorData, Alert } from '../types';
import { evaluateReading } from '../utils/alerts';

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
  const latest = useRef(currentData);
  const nextId = useRef(0);

  useEffect(() => {
    const interval = setInterval(() => {
      const prevData = latest.current;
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

      latest.current = newData;
      setCurrentData(newData);
      setHistory(prev => [...prev, newData].slice(-MAX_HISTORY_LENGTH));

      const newAlerts: Alert[] = evaluateReading(newData).map(finding => ({
        ...finding,
        id: nextId.current++,
        timestamp: newTimestamp,
      }));
      if (newAlerts.length > 0) {
        setAlerts(prev => [...newAlerts, ...prev].slice(0, 20));
      }
    }, 2000); // Update every 2 seconds

    // eslint-disable-next-line react-hooks/exhaustive-deps
    return () => clearInterval(interval);
  }, []);

  return { currentData, history, alerts };
};
