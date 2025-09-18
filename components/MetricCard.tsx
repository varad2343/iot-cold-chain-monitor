
import React from 'react';
import type { Status } from '../types';

interface MetricCardProps {
  title: string;
  value: string;
  unit: string;
  status: Status;
  icon: 'temp' | 'humidity' | 'shock';
}

const statusStyles: { [key in Status]: { bg: string; border: string; text: string; } } = {
  safe: { bg: 'bg-green-800/30', border: 'border-green-500', text: 'text-green-400' },
  warning: { bg: 'bg-yellow-800/30', border: 'border-yellow-500', text: 'text-yellow-400' },
  danger: { bg: 'bg-red-800/30', border: 'border-red-500', text: 'text-red-400' },
};

const icons = {
  temp: (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v1m0 14v1m-6-8h-1m14 0h-1m-7-7h.01M7 11h.01M17 11h.01M7 15h.01M17 15h.01M12 8a4 4 0 110 8 4 4 0 010-8z" />
    </svg>
  ),
  humidity: (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 18L18.75 16.5M17.25 18L15.75 16.5M17.25 18V6.75C17.25 5.1 16.15 3.75 14.5 3.75S11.75 5.1 11.75 6.75V11.5M6.75 12.75H9.75M6.75 12.75L4.5 15.375M9.75 12.75L12 15.375" />
    </svg>
  ),
  shock: (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 4.5v15m6-15v15m-10.875 0h15.75" />
    </svg>
  ),
};

export const MetricCard: React.FC<MetricCardProps> = ({ title, value, unit, status, icon }) => {
  const styles = statusStyles[status];

  return (
    <div className={`p-6 rounded-lg shadow-lg border-2 ${styles.border} ${styles.bg} transition-all duration-300`}>
      <div className="flex justify-between items-start">
        <h3 className="text-lg font-semibold text-gray-300">{title}</h3>
        <div className={`${styles.text}`}>{icons[icon]}</div>
      </div>
      <div className="mt-4 flex items-baseline">
        <p className={`text-4xl font-bold ${styles.text}`}>{value}</p>
        <span className="ml-2 text-xl text-gray-400">{unit}</span>
      </div>
      <div className="mt-2 h-1 w-full bg-gray-700 rounded-full">
         <div className={`h-1 rounded-full ${status === 'safe' ? 'bg-green-500' : status === 'warning' ? 'bg-yellow-500' : 'bg-red-500'}`}></div>
      </div>
    </div>
  );
};
