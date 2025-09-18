
import React, { useState, useEffect } from 'react';
import type { Alert, SensorData } from '../types';
import { getAIRecommendation } from '../services/geminiService';

interface AiRecommendationModalProps {
  isOpen: boolean;
  onClose: () => void;
  alert: Alert | null;
  currentData: SensorData | null;
}

export const AiRecommendationModal: React.FC<AiRecommendationModalProps> = ({ isOpen, onClose, alert, currentData }) => {
  const [recommendation, setRecommendation] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (isOpen && alert && currentData) {
      setIsLoading(true);
      setRecommendation('');
      const fetchRecommendation = async () => {
        try {
          const result = await getAIRecommendation(alert, currentData);
          setRecommendation(result);
        } catch (error) {
          setRecommendation('Failed to get recommendation. Please try again.');
        } finally {
          setIsLoading(false);
        }
      };
      fetchRecommendation();
    }
  }, [isOpen, alert, currentData]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-800 rounded-lg shadow-2xl p-6 w-full max-w-2xl border border-gray-700">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-cyan-400">AI-Powered Recommendation</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white">&times;</button>
        </div>
        
        <div className="bg-red-900/50 p-3 rounded-md mb-4 border border-red-700">
            <p className="font-semibold text-red-300">Alert: {alert?.message}</p>
            <p className="text-sm text-red-400">Timestamp: {alert?.timestamp}</p>
        </div>

        <div className="bg-gray-900 p-4 rounded-md min-h-[150px]">
          <h3 className="font-semibold text-lg text-gray-300 mb-2">Action Plan:</h3>
          {isLoading ? (
            <div className="flex items-center space-x-2 text-gray-400">
                <div className="w-5 h-5 border-t-2 border-b-2 border-cyan-400 rounded-full animate-spin"></div>
                <span>Generating recommendations from Gemini AI...</span>
            </div>
          ) : (
            <div className="text-gray-300 whitespace-pre-wrap space-y-2">
              {recommendation.split('\n').map((line, index) => <p key={index}>{line}</p>)}
            </div>
          )}
        </div>

        <button
          onClick={onClose}
          className="mt-6 w-full bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-2 px-4 rounded-lg transition duration-300"
        >
          Close
        </button>
      </div>
    </div>
  );
};
