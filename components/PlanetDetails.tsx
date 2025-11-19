import React, { useState, useEffect } from 'react';
import { PlanetData, GeminiPlanetResponse } from '../types';
import { fetchPlanetDetails } from '../services/geminiService';
import { X, Sparkles, Thermometer, History, Info, ChevronRight } from 'lucide-react';

interface PlanetDetailsProps {
  planet: PlanetData;
  onClose: () => void;
}

const PlanetDetails: React.FC<PlanetDetailsProps> = ({ planet, onClose }) => {
  const [geminiData, setGeminiData] = useState<GeminiPlanetResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    let isMounted = true;
    setGeminiData(null);
    setLoading(true);
    setError(false);

    fetchPlanetDetails(planet.name)
      .then(data => {
        if (isMounted) {
          setGeminiData(data);
          setLoading(false);
        }
      })
      .catch(() => {
        if (isMounted) {
          setError(true);
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [planet.name]);

  return (
    <div className="fixed right-0 top-0 h-full w-full sm:w-96 bg-black/80 backdrop-blur-xl border-l border-white/10 text-white p-6 shadow-2xl z-50 overflow-y-auto transition-transform duration-300 ease-in-out animate-in slide-in-from-right">
      <button 
        onClick={onClose}
        className="absolute top-4 right-4 p-2 hover:bg-white/10 rounded-full transition-colors"
      >
        <X size={24} />
      </button>

      <div className="mt-8">
        <h2 className="text-4xl font-bold mb-2" style={{ color: planet.color }}>{planet.name}</h2>
        <p className="text-gray-300 text-lg leading-relaxed mb-6">{planet.description}</p>

        {/* Static Stats */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="bg-white/5 p-4 rounded-xl border border-white/10">
            <p className="text-xs text-gray-400 uppercase tracking-wider">Radius</p>
            <p className="font-mono text-lg">{planet.realRadius}</p>
          </div>
          <div className="bg-white/5 p-4 rounded-xl border border-white/10">
            <p className="text-xs text-gray-400 uppercase tracking-wider">Distance</p>
            <p className="font-mono text-lg">{planet.realDistance}</p>
          </div>
          <div className="bg-white/5 p-4 rounded-xl border border-white/10">
            <p className="text-xs text-gray-400 uppercase tracking-wider">Orbital Period</p>
            <p className="font-mono text-lg">{planet.orbitPeriod}</p>
          </div>
          <div className="bg-white/5 p-4 rounded-xl border border-white/10">
            <p className="text-xs text-gray-400 uppercase tracking-wider">Moons</p>
            <p className="font-mono text-lg">{planet.moons}</p>
          </div>
        </div>

        {/* AI Content Section */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="text-purple-400" size={20} />
            <h3 className="text-xl font-semibold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Cosmic Intelligence
            </h3>
          </div>

          {loading ? (
            <div className="space-y-3 animate-pulse">
              <div className="h-24 bg-white/5 rounded-xl"></div>
              <div className="h-24 bg-white/5 rounded-xl"></div>
            </div>
          ) : error ? (
             <div className="p-4 bg-red-500/20 border border-red-500/30 rounded-xl text-red-200 text-sm">
               Unable to contact the cosmic network (API Error).
             </div>
          ) : geminiData ? (
            <>
              <div className="bg-gradient-to-br from-indigo-900/50 to-purple-900/50 p-5 rounded-xl border border-indigo-500/30 hover:border-indigo-500/50 transition-all">
                <div className="flex items-center gap-2 text-indigo-300 mb-2">
                  <Info size={16} />
                  <span className="font-bold text-xs uppercase tracking-wider">Did You Know?</span>
                </div>
                <p className="text-gray-200 text-sm leading-relaxed">{geminiData.fact}</p>
              </div>

              <div className="bg-gradient-to-br from-orange-900/50 to-red-900/50 p-5 rounded-xl border border-orange-500/30 hover:border-orange-500/50 transition-all">
                 <div className="flex items-center gap-2 text-orange-300 mb-2">
                  <Thermometer size={16} />
                  <span className="font-bold text-xs uppercase tracking-wider">Cosmic Forecast</span>
                </div>
                <p className="text-gray-200 text-sm leading-relaxed">{geminiData.weather}</p>
              </div>

              <div className="bg-gradient-to-br from-emerald-900/50 to-teal-900/50 p-5 rounded-xl border border-emerald-500/30 hover:border-emerald-500/50 transition-all">
                 <div className="flex items-center gap-2 text-emerald-300 mb-2">
                  <History size={16} />
                  <span className="font-bold text-xs uppercase tracking-wider">History Log</span>
                </div>
                <p className="text-gray-200 text-sm leading-relaxed">{geminiData.history}</p>
              </div>
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
};

export default PlanetDetails;
