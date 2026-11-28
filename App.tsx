
import React, { useState } from 'react';
import { Header } from './components/Header';
import { MetricCard } from './components/MetricCard';
import { HistoryChart } from './components/HistoryChart';
import { AlertLog } from './components/AlertLog';
import { AiRecommendationModal } from './components/AiRecommendationModal';
import { useSensorData } from './hooks/useSensorData';
import type { Alert, Status } from './types';

const App: React.FC = () => {
  const { currentData, history, alerts } = useSensorData();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeAlert, setActiveAlert] = useState<Alert | null>(null);

  const getStatus = (value: number, min: number, max: number): Status => {
    if (value < min || value > max) return 'danger';
    if (value < min + 1 || value > max - 1) return 'warning';
    return 'safe';
  };

  const tempStatus = getStatus(currentData.temperature, 2, 8);
  const humidityStatus = getStatus(currentData.humidity, 30, 70);
  const shockStatus: Status = currentData.shock > 0.8 ? 'danger' : currentData.shock > 0.6 ? 'warning' : 'safe';

  const handleGetRecommendation = (alert: Alert) => {
    setActiveAlert(alert);
    setIsModalOpen(true);
  };
  
  const criticalAlert = alerts.find(a => a.level === 'danger');

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-sans">
      <Header lastUpdate={currentData.timestamp} />

      <main className="p-4 sm:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-2 xl:col-span-3 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
          <MetricCard 
            title="Temperature" 
            value={currentData.temperature.toFixed(2)} 
            unit="°C" 
            status={tempStatus} 
            icon="temp"
          />
          <MetricCard 
            title="Humidity" 
            value={currentData.humidity.toFixed(2)} 
            unit="%" 
            status={humidityStatus} 
            icon="humidity"
          />
          <MetricCard 
            title="Shock/Vibration" 
            value={currentData.shock.toFixed(2)} 
            unit="g" 
            status={shockStatus} 
            icon="shock"
          />
          
          <div className="sm:col-span-2 xl:col-span-3 bg-gray-800 p-4 rounded-lg shadow-lg">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">Sensor History</h2>
            <HistoryChart data={history} />
          </div>

           <div className="sm:col-span-2 xl:col-span-3">
            {criticalAlert && (
              <div className="mt-6 bg-red-900/50 border border-red-700 p-6 rounded-lg shadow-lg flex flex-col items-center justify-center text-center">
                  <h2 className="text-2xl font-bold text-red-300 mb-2">CRITICAL ALERT!</h2>
                  <p className="text-lg text-red-200 mb-4">Immediate action may be required. Get an AI-powered recommendation to mitigate risks.</p>
                  <button
                    onClick={() => handleGetRecommendation(criticalAlert)}
                    className="bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-6 rounded-lg transition duration-300 ease-in-out shadow-md hover:shadow-lg transform hover:scale-105"
                  >
                    Get AI Recommendation
                  </button>
              </div>
            )}
           </div>

        </div>

        {/* Right Column */}
        <div className="lg:col-span-1 xl:col-span-1 bg-gray-800 p-4 rounded-lg shadow-lg">
           <h2 className="text-xl font-bold mb-4 text-cyan-400">Alert Log</h2>
          <AlertLog alerts={alerts} onGetRecommendation={handleGetRecommendation} />
        </div>
      </main>

      <AiRecommendationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        alert={activeAlert}
        currentData={currentData}
      />
    </div>
  );
};

export default App;
