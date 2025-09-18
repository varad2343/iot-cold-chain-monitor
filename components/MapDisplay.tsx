
import React from 'react';
import type { Location } from '../types';

interface MapDisplayProps {
  location: Location;
}

export const MapDisplay: React.FC<MapDisplayProps> = ({ location }) => {
  // This is a simplified, visual representation of a map, not a real map API.
  // The dot's position is calculated based on its lat/lng relative to a fixed box.
  const mapBounds = {
    top: 28.7,
    bottom: 28.5,
    left: 77.1,
    right: 77.3,
  };
  
  const xPercent = ((location.lng - mapBounds.left) / (mapBounds.right - mapBounds.left)) * 100;
  const yPercent = ((mapBounds.top - location.lat) / (mapBounds.top - mapBounds.bottom)) * 100;
  
  return (
    <div className="relative w-full h-64 bg-gray-700 rounded-lg overflow-hidden border-2 border-gray-600">
      {/* Fake map background */}
      <div className="absolute top-1/4 left-1/4 w-1/2 h-1/2 border-2 border-dashed border-gray-500/50 rounded-lg"></div>
      <div className="absolute top-10 right-10 w-1/3 h-1/4 bg-gray-600/50 rounded"></div>
      <div className="absolute bottom-5 left-5 w-1/4 h-1/3 bg-gray-600/50 rounded"></div>
      
      {/* Vehicle location dot */}
      <div 
        className="absolute w-4 h-4 rounded-full bg-cyan-400 border-2 border-white shadow-lg transform -translate-x-1/2 -translate-y-1/2 transition-all duration-1000 linear"
        style={{ left: `${xPercent}%`, top: `${yPercent}%` }}
      >
         <div className="absolute inset-0 rounded-full bg-cyan-400 animate-ping"></div>
      </div>
      
      <div className="absolute bottom-2 right-2 bg-gray-900/70 p-2 rounded text-xs text-gray-300">
        <p>Lat: {location.lat.toFixed(4)}</p>
        <p>Lng: {location.lng.toFixed(4)}</p>
      </div>
    </div>
  );
};
