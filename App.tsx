import React, { useState } from 'react';
import SolarSystem from './components/SolarSystem';
import Controls from './components/Controls';
import PlanetDetails from './components/PlanetDetails';
import { PlanetData } from './types';

const App: React.FC = () => {
  const [speed, setSpeed] = useState(1);
  const [isPlaying, setIsPlaying] = useState(true);
  const [zoom, setZoom] = useState(1);
  const [selectedPlanet, setSelectedPlanet] = useState<PlanetData | null>(null);
  const [isTrueScale, setIsTrueScale] = useState(false);
  const [resetKey, setResetKey] = useState(0);

  const handleReset = () => {
    setZoom(1);
    setSpeed(1);
    setIsPlaying(true);
    setIsTrueScale(false);
    setResetKey(prev => prev + 1);
  };

  return (
    <div className="w-full h-screen bg-black relative text-white overflow-hidden font-sans">
      {/* Background Layer with stars (CSS only for performance) */}
      <div className="absolute inset-0 z-0 opacity-80 pointer-events-none">
         <div className="absolute h-[2px] w-[2px] bg-white rounded-full top-10 left-20 shadow-[0_0_4px_white]"></div>
         <div className="absolute h-[3px] w-[3px] bg-blue-200 rounded-full top-1/4 left-1/3 opacity-50"></div>
         <div className="absolute h-[1px] w-[1px] bg-white rounded-full bottom-1/3 right-20"></div>
         <div className="absolute h-[2px] w-[2px] bg-purple-200 rounded-full bottom-10 left-10 opacity-70"></div>
         <div className="absolute h-[1px] w-[1px] bg-white rounded-full top-1/2 right-1/2"></div>
         {/* A more robust starfield would typically be generated via canvas or repeated CSS gradients */}
         <div style={{
             backgroundImage: 'radial-gradient(white, rgba(255,255,255,.2) 2px, transparent 3px)',
             backgroundSize: '550px 550px',
             backgroundPosition: '0 0',
             width: '100%', height: '100%', position: 'absolute'
         }}></div>
      </div>

      {/* Main Visualization */}
      <div className="absolute inset-0 z-10">
        <SolarSystem 
          key={resetKey}
          speed={speed}
          isPlaying={isPlaying}
          zoom={zoom}
          onPlanetSelect={setSelectedPlanet}
          isTrueScale={isTrueScale}
        />
      </div>

      {/* UI Layers */}
      <Controls 
        isPlaying={isPlaying}
        onTogglePlay={() => setIsPlaying(!isPlaying)}
        speed={speed}
        onSpeedChange={setSpeed}
        zoom={zoom}
        onZoomChange={setZoom}
        onReset={handleReset}
        isTrueScale={isTrueScale}
        onToggleScale={() => setIsTrueScale(!isTrueScale)}
      />

      {/* Planet Detail Side Panel */}
      {selectedPlanet && (
        <PlanetDetails 
          planet={selectedPlanet} 
          onClose={() => setSelectedPlanet(null)} 
        />
      )}

      {/* Mobile hint */}
      <div className="absolute top-6 right-6 z-20 sm:hidden">
        <span className="text-xs text-white/30 bg-white/10 px-2 py-1 rounded-full border border-white/5">
           Tap planets for info
        </span>
      </div>
    </div>
  );
};

export default App;