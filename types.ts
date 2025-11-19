export interface PlanetData {
  id: string;
  name: string;
  color: string;
  radius: number; // Relative size for visualization
  distance: number; // Distance from sun for visualization
  speed: number; // Orbit speed factor
  realRadius: string; // Real world data
  realDistance: string; // Real world data
  orbitPeriod: string;
  description: string;
  moons?: number;
  au: number; // Distance in Astronomical Units
  eccentricity?: number; // 0 to 1
  schematicEccentricity?: number; // Tuned for visual layout
  type?: 'planet' | 'dwarf-planet' | 'comet';
  meanLong?: number; // Degrees at J2000
  dailyRate?: number; // Degrees per day
}

export interface GeminiPlanetResponse {
  fact: string;
  weather: string;
  history: string;
}