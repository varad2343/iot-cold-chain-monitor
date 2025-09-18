
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import type { SensorData } from '../types';

interface HistoryChartProps {
  data: SensorData[];
}

export const HistoryChart: React.FC<HistoryChartProps> = ({ data }) => {
  return (
    <div style={{ width: '100%', height: 300 }}>
        <ResponsiveContainer>
            <LineChart
                data={data}
                margin={{ top: 5, right: 30, left: 0, bottom: 5 }}
            >
                <CartesianGrid strokeDasharray="3 3" stroke="#4A5568" />
                <XAxis dataKey="timestamp" stroke="#A0AEC0" />
                <YAxis yAxisId="left" stroke="#38B2AC" label={{ value: 'Temp (°C)', angle: -90, position: 'insideLeft', fill: '#38B2AC' }} />
                <YAxis yAxisId="right" orientation="right" stroke="#4299E1" label={{ value: 'Humidity (%)', angle: -90, position: 'insideRight', fill: '#4299E1' }} />
                <Tooltip 
                    contentStyle={{ backgroundColor: '#1A202C', border: '1px solid #2D3748' }}
                    labelStyle={{ color: '#E2E8F0' }}
                />
                <Legend wrapperStyle={{color: '#E2E8F0'}} />
                <Line yAxisId="left" type="monotone" dataKey="temperature" stroke="#38B2AC" strokeWidth={2} dot={false} activeDot={{ r: 8 }} />
                <Line yAxisId="right" type="monotone" dataKey="humidity" stroke="#4299E1" strokeWidth={2} dot={false} activeDot={{ r: 8 }} />
            </LineChart>
        </ResponsiveContainer>
    </div>
  );
};
