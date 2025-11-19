import React from 'react';
import { Play, Pause, ZoomIn, ZoomOut, RotateCcw, Scan, ScanEye } from 'lucide-react';

interface ControlsProps {
  isPlaying: boolean;
  onTogglePlay: () => void;
  speed: number;
  onSpeedChange: (speed: number) => void;
  zoom: number;
  onZoomChange: (zoom: number) => void;
  onReset: () => void;
  isTrueScale: boolean;
  onToggleScale: () => void;
}

const Controls: React.FC<ControlsProps> = ({
  isPlaying,
  onTogglePlay,
  speed,
  onSpeedChange,
  zoom,
  onZoomChange,
  onReset,
  isTrueScale,
  onToggleScale
}) => {
  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-black/60 backdrop-blur-md border border-white/10 rounded-2xl px-6 py-3 flex items-center gap-6 shadow-xl z-40">
      
      {/* Playback */}
      <div className="flex items-center gap-2">
        <button
          onClick={onTogglePlay}
          className="p-2 bg-white text-black rounded-full hover:bg-gray-200 transition-colors"
        >
          {isPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" />}
        </button>
        <button 
          onClick={onReset}
          className="p-2 text-white/70 hover:text-white hover:bg-white/10 rounded-full transition-all"
          title="Reset View"
        >
           <RotateCcw size={18} />
        </button>
      </div>

      <div className="h-8 w-px bg-white/10"></div>

      {/* Scale Toggle */}
      <button
        onClick={onToggleScale}
        className={`flex items-center gap-2 px-3 py-1.5 rounded-lg transition-all border ${
          isTrueScale 
            ? 'bg-indigo-500/20 border-indigo-500 text-indigo-300' 
            : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10'
        }`}
        title={isTrueScale ? "Switch to Schematic View" : "Switch to True Scale"}
      >
        {isTrueScale ? <ScanEye size={16} /> : <Scan size={16} />}
        <span className="text-xs font-mono uppercase hidden sm:inline">
          {isTrueScale ? "True Scale" : "Schematic"}
        </span>
      </button>

      <div className="h-8 w-px bg-white/10"></div>

      {/* Speed Slider */}
      <div className="flex items-center gap-3">
        <span className="text-xs font-mono text-gray-400 uppercase hidden sm:inline">Speed</span>
        <input
          type="range"
          min="0"
          max="5"
          step="0.1"
          value={speed}
          onChange={(e) => onSpeedChange(parseFloat(e.target.value))}
          className="w-24 h-1 bg-white/20 rounded-lg appearance-none cursor-pointer hover:bg-white/40 transition-all accent-indigo-500"
        />
        <span className="text-xs font-mono text-indigo-400 min-w-[3ch]">{speed.toFixed(1)}x</span>
      </div>

      <div className="h-8 w-px bg-white/10"></div>

      {/* Zoom */}
      <div className="flex items-center gap-2">
         <button 
            onClick={() => onZoomChange(Math.min(zoom + 0.2, 3))}
            className="p-1.5 text-white/70 hover:text-white hover:bg-white/10 rounded-lg transition-all"
         >
            <ZoomIn size={18} />
         </button>
         <span className="text-xs font-mono text-gray-400 min-w-[4ch] text-center">{(zoom * 100).toFixed(0)}%</span>
         <button 
            onClick={() => onZoomChange(Math.max(zoom - 0.2, 0.02))}
            className="p-1.5 text-white/70 hover:text-white hover:bg-white/10 rounded-lg transition-all"
         >
            <ZoomOut size={18} />
         </button>
      </div>

    </div>
  );
};

export default Controls;