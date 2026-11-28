
import React, { type JSX } from 'react';
import type { Alert, Status } from '../types';

interface AlertLogProps {
  alerts: Alert[];
  onGetRecommendation: (alert: Alert) => void;
}

const alertStyles: { [key in Status]: { bg: string; icon: JSX.Element } } = {
  danger: {
    bg: 'bg-red-900/50',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-400 mr-3 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
      </svg>
    ),
  },
  warning: {
    bg: 'bg-yellow-900/50',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-yellow-400 mr-3 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M8.257 3.099c.636-1.214 2.252-1.214 2.888 0l6.213 11.852c.636 1.214-.214 2.799-1.444 2.799H3.488c-1.23 0-2.08-1.585-1.444-2.799L8.257 3.099zM10 6a1 1 0 011 1v4a1 1 0 11-2 0V7a1 1 0 011-1zm-1 8a1 1 0 102 0 1 1 0 00-2 0z" clipRule="evenodd" />
      </svg>
    ),
  },
  safe: { bg: '', icon: <></> }, // Should not happen for alerts
};

export const AlertLog: React.FC<AlertLogProps> = ({ alerts, onGetRecommendation }) => {
  return (
    <div className="space-y-3 h-[calc(100vh-120px)] overflow-y-auto pr-2">
      {alerts.length === 0 ? (
        <div className="text-center text-gray-500 pt-10">No alerts. System is stable.</div>
      ) : (
        alerts.map(alert => (
          <div key={alert.id} className={`p-3 rounded-lg flex items-start ${alertStyles[alert.level].bg}`}>
            {alertStyles[alert.level].icon}
            <div className="flex-grow">
              <p className="font-semibold text-gray-300">{alert.message}</p>
              <p className="text-xs text-gray-500">{alert.timestamp}</p>
              {alert.level === 'danger' && (
                <button
                  onClick={() => onGetRecommendation(alert)}
                  className="text-xs mt-2 text-cyan-400 hover:text-cyan-300 font-semibold"
                >
                  Get AI Advice
                </button>
              )}
            </div>
          </div>
        ))
      )}
    </div>
  );
};
