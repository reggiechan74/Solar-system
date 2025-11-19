import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { PLANETS } from '../constants';
import { PlanetData } from '../types';

interface SolarSystemProps {
  speed: number;
  isPlaying: boolean;
  zoom: number;
  onPlanetSelect: (planet: PlanetData) => void;
  isTrueScale: boolean;
}

const SolarSystem: React.FC<SolarSystemProps> = ({ speed, isPlaying, zoom, onPlanetSelect, isTrueScale }) => {
  const [time, setTime] = useState(0);
  const requestRef = useRef<number>(0);
  const previousTimeRef = useRef<number | undefined>(undefined);
  
  // Center of the SVG (based on viewBox)
  const centerX = 500;
  const centerY = 500;

  // Scale factor: 150 pixels per AU for true scale
  const PIXELS_PER_AU = 150;

  // Calculate initial positions relative to Earth
  const startOffsets = useMemo(() => {
    const now = new Date();
    const j2000 = new Date('2000-01-01T12:00:00Z');
    const daysSinceJ2000 = (now.getTime() - j2000.getTime()) / (1000 * 60 * 60 * 24);

    // Calculate current mean longitude for Earth to use as reference (3 o'clock = 0 rad)
    const earthData = PLANETS.find(p => p.id === 'earth');
    const earthL = (earthData?.meanLong || 0) + (earthData?.dailyRate || 0) * daysSinceJ2000;

    const offsets: Record<string, number> = {};
    
    PLANETS.forEach(planet => {
      const currentL = (planet.meanLong || 0) + (planet.dailyRate || 0) * daysSinceJ2000;
      
      // Relative to Earth. Earth is visually at 0 radians.
      // If Earth is at 100 deg, and Planet is at 190 deg, Planet is +90 deg relative to Earth.
      // We subtract Earth's longitude from Planet's longitude to get the relative angle.
      let diff = currentL - earthL;
      
      // Convert to radians
      offsets[planet.id] = diff * (Math.PI / 180);
    });
    
    return offsets;
  }, []);

  // Newton-Raphson solver for Kepler's Equation: M = E - e * sin(E)
  // We need to find E (Eccentric Anomaly) given M (Mean Anomaly) and e (eccentricity)
  const solveKepler = (M: number, e: number): number => {
    let E = M; // Initial guess
    for (let i = 0; i < 5; i++) {
      const delta = E - e * Math.sin(E) - M;
      const derivative = 1 - e * Math.cos(E);
      E = E - delta / derivative;
    }
    return E;
  };
  
  const animate = useCallback((timestamp: number) => {
    if (previousTimeRef.current !== undefined && isPlaying) {
      const deltaTime = timestamp - previousTimeRef.current;
      // Increment time based on delta and speed multiplier
      // At speed 1, time increases by ~1 unit every 33 seconds (at 60fps)
      // We want 1 Earth Year (2 * PI) to take roughly 15 seconds at 1x speed for good UX
      // 2 * PI = 6.28. 
      // 0.0005 * 16ms = 0.008 per frame. 6.28 / 0.008 = 785 frames = ~13 seconds.
      setTime(prevTime => prevTime + (deltaTime * 0.0005 * speed));
    }
    previousTimeRef.current = timestamp;
    requestRef.current = requestAnimationFrame(animate);
  }, [isPlaying, speed]);

  useEffect(() => {
    requestRef.current = requestAnimationFrame(animate);
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [animate]);

  // Reset previousTimeRef when play state changes to avoid jumps
  useEffect(() => {
    previousTimeRef.current = undefined;
  }, [isPlaying]);

  // Calculate elapsed Earth time
  // time = radians for Earth. 2*PI = 1 Year.
  const earthYearsTotal = time / (2 * Math.PI);
  const currentYear = Math.floor(earthYearsTotal);
  const currentDay = Math.floor((earthYearsTotal % 1) * 365.25);

  // Calculate dynamic viewBox for zoom
  const viewSize = 1000 / zoom;
  const viewBoxX = centerX - (viewSize / 2);
  const viewBoxY = centerY - (viewSize / 2);

  return (
    <div className="w-full h-full bg-black relative overflow-hidden cursor-move select-none">
      {/* Background Stars using CSS patterns would be performant, but simple SVG dots work for this scale */}
      <svg 
        className="w-full h-full"
        viewBox={`${viewBoxX} ${viewBoxY} ${viewSize} ${viewSize}`}
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <radialGradient id="sunGradient" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFF" stopOpacity="1" />
            <stop offset="20%" stopColor="#FFD700" stopOpacity="1" />
            <stop offset="50%" stopColor="#FF8C00" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#FF4500" stopOpacity="0" />
          </radialGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="2.5" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
          {/* Comet Tail Gradient */}
          <linearGradient id="cometTail" x1="0%" y1="0%" x2="100%" y2="0%">
             <stop offset="0%" stopColor="rgba(255,255,255,0.9)" />
             <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </linearGradient>
        </defs>

        {/* Orbits */}
        {PLANETS.map((planet) => {
           const semiMajorAxis = isTrueScale ? planet.au * PIXELS_PER_AU : planet.distance;
           const eccentricity = isTrueScale ? (planet.eccentricity || 0) : (planet.schematicEccentricity || 0);
           
           if (eccentricity > 0.05) {
               // Elliptical Orbit
               const semiMinorAxis = semiMajorAxis * Math.sqrt(1 - eccentricity * eccentricity);
               // Distance from center to focus (Sun)
               const c = semiMajorAxis * eccentricity;
               
               return (
                <ellipse
                    key={`orbit-${planet.id}`}
                    cx={centerX - c} // Shift center so Sun is at the right focus
                    cy={centerY}
                    rx={semiMajorAxis}
                    ry={semiMinorAxis}
                    fill="none"
                    stroke="rgba(255, 255, 255, 0.5)"
                    strokeWidth={isTrueScale ? (2 / zoom) : 1}
                    strokeDasharray={isTrueScale ? `${10/zoom} ${10/zoom}` : "5 5"}
                />
               );
           } else {
               // Circular Orbit (Simplified)
               return (
                <circle
                  key={`orbit-${planet.id}`}
                  cx={centerX}
                  cy={centerY}
                  r={semiMajorAxis}
                  fill="none"
                  stroke="rgba(255, 255, 255, 0.5)"
                  strokeWidth={isTrueScale ? (2 / zoom) : 1} 
                  strokeDasharray={isTrueScale ? `${10/zoom} ${10/zoom}` : "5 5"}
                />
              );
           }
        })}

        {/* Sun */}
        <circle
          cx={centerX}
          cy={centerY}
          r={35}
          fill="url(#sunGradient)"
          filter="url(#glow)"
          className="cursor-pointer hover:scale-110 transition-transform duration-300 origin-center"
        />

        {/* Planets and Comets */}
        {PLANETS.map((planet) => {
          let x, y;
          let tailRotation = 0;
          const semiMajorAxis = isTrueScale ? planet.au * PIXELS_PER_AU : planet.distance;
          const eccentricity = isTrueScale ? (planet.eccentricity || 0) : (planet.schematicEccentricity || 0);
          
          // Add initial offset to the time component
          const startPhase = startOffsets[planet.id] || 0;

          if (eccentricity > 0.05) {
            // Keplerian Orbit Calculation
            // M (Mean Anomaly) = startPhase + (time * speed)
            const M = startPhase + (time * planet.speed); 
            const E = solveKepler(M, eccentricity); // Eccentric Anomaly
            const semiMinorAxis = semiMajorAxis * Math.sqrt(1 - eccentricity * eccentricity);
            
            // Position relative to Sun (Focus)
            // x = a(cos E - e)
            // y = b sin E
            const relX = semiMajorAxis * (Math.cos(E) - eccentricity);
            const relY = semiMinorAxis * Math.sin(E);
            
            x = centerX + relX;
            y = centerY + relY;

            // Comet Tail Logic: Align with velocity to create a "Trail" effect
            // Velocity direction is tangent to ellipse.
            // dx/dE = -a sin E, dy/dE = b cos E
            if (planet.type === 'comet') {
              const tx = -semiMajorAxis * Math.sin(E);
              const ty = semiMinorAxis * Math.cos(E);
              // If speed is negative (retrograde), motion is opposite to tangent of increasing E.
              // Tail should point opposite to motion.
              // Motion ~ -Tangent. Tail ~ Tangent.
              // If speed is positive, Motion ~ Tangent. Tail ~ -Tangent.
              tailRotation = Math.atan2(ty, tx) * (180 / Math.PI);
              if (planet.speed > 0) tailRotation += 180;
            }
            
          } else {
            // Simple Circular Orbit
            const angle = startPhase + (time * planet.speed);
            x = centerX + semiMajorAxis * Math.cos(angle);
            y = centerY + semiMajorAxis * Math.sin(angle);

            if (planet.type === 'comet') {
               // Tangent to circle (-sin, cos)
               const tx = -Math.sin(angle);
               const ty = Math.cos(angle);
               tailRotation = Math.atan2(ty, tx) * (180 / Math.PI);
               if (planet.speed > 0) tailRotation += 180;
            }
          }

          return (
            <g 
                key={planet.id} 
                transform={`translate(${x}, ${y})`}
                onClick={(e) => {
                    e.stopPropagation();
                    onPlanetSelect(planet);
                }}
                className="cursor-pointer group"
            >
              {/* Comet Tail Logic */}
              {planet.type === 'comet' && (
                  <g transform={`rotate(${tailRotation})`}>
                      {/* Tail points along +X axis after rotation. 
                          Logic aligns this to be opposite of velocity (a trail).
                      */}
                      <path 
                        d={`M 0 -1 L ${90 * (isTrueScale ? 1/zoom : 1)} -12 L ${90 * (isTrueScale ? 1/zoom : 1)} 12 L 0 1 Z`} 
                        fill="url(#cometTail)" 
                        className="opacity-90"
                      />
                  </g>
              )}

              {/* Interaction area */}
              <circle r={(planet.radius + 10) / (isTrueScale ? Math.min(1, zoom * 5) : 1)} fill="transparent" />
              
              {/* Visible Body */}
              <circle
                r={planet.radius}
                fill={planet.color}
                className="transition-transform duration-300 group-hover:scale-150 group-hover:stroke-white group-hover:stroke-2"
                transform={`scale(${isTrueScale && zoom < 0.2 ? 1/zoom * 0.2 : 1})`}
              />
              
              {/* Label */}
              <text
                y={planet.radius + 15}
                textAnchor="middle"
                fill="white"
                fontSize={12 / (isTrueScale && zoom < 0.5 ? zoom : 1)}
                className="opacity-0 group-hover:opacity-100 transition-opacity select-none pointer-events-none font-mono"
                style={{ textShadow: '0 2px 4px black' }}
              >
                {planet.name}
              </text>
              
              {/* Moons */}
              {(planet.moons || 0) > 0 && Array.from({ length: Math.min(planet.moons || 0, 5) }).map((_, index) => {
                 const moonDistance = planet.radius + 10 + (index * 6);
                 const moonSpeed = 12 / (1 + (index * 0.5)); 
                 const moonAngle = (time * moonSpeed) + (index * (Math.PI / 2)); 
                 
                 const moonX = Math.cos(moonAngle) * moonDistance;
                 const moonY = Math.sin(moonAngle) * moonDistance;
                 
                 return (
                   <g key={`moon-${planet.id}-${index}`} className="pointer-events-none">
                     <circle 
                       cx={0} 
                       cy={0} 
                       r={moonDistance}
                       fill="none"
                       stroke="rgba(255,255,255,0.15)"
                       strokeWidth="0.5"
                     />
                     <circle
                       cx={moonX}
                       cy={moonY}
                       r={Math.max(1.5, planet.radius * 0.15)}
                       fill="#A0A0A0"
                     />
                   </g>
                 );
              })}
            </g>
          );
        })}
      </svg>
      
      {/* Overlay Text */}
      <div className="absolute top-6 left-6 pointer-events-none space-y-4">
        <div>
          <h1 className="text-white font-bold text-2xl tracking-tight">Solar Explorer</h1>
          <p className="text-white/50 text-sm font-mono mt-1">
             Scale: <span className={isTrueScale ? "text-indigo-400 font-bold" : "text-white/70"}>
               {isTrueScale ? "True Orbit (Bodies not to scale)" : "Schematic"}
             </span>
          </p>
        </div>

        {/* Time Display */}
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-3 rounded-lg inline-block min-w-[180px]">
           <p className="text-xs text-indigo-300 uppercase tracking-widest mb-1 font-semibold">Mission Time</p>
           <div className="flex items-baseline gap-2 font-mono text-white">
              <span className="text-2xl">{currentYear}</span>
              <span className="text-sm text-white/50">Years</span>
              <span className="text-2xl w-[3ch] text-right">{currentDay}</span>
              <span className="text-sm text-white/50">Days</span>
           </div>
        </div>
      </div>
    </div>
  );
};

export default SolarSystem;