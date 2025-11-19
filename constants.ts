import { PlanetData } from './types';

export const PLANETS: PlanetData[] = [
  {
    id: 'mercury',
    name: 'Mercury',
    color: '#A0A0A0',
    radius: 4,
    distance: 60,
    speed: 4.147, // 365.25 / 88 days
    realRadius: '2,439.7 km',
    realDistance: '57.9 million km',
    orbitPeriod: '88 days',
    description: 'The smallest planet in the Solar System and the closest to the Sun.',
    moons: 0,
    au: 0.39,
    type: 'planet',
    meanLong: 252.25,
    dailyRate: 4.092
  },
  {
    id: 'venus',
    name: 'Venus',
    color: '#E3BB76',
    radius: 8,
    distance: 90,
    speed: 1.622, // 365.25 / 225 days
    realRadius: '6,051.8 km',
    realDistance: '108.2 million km',
    orbitPeriod: '225 days',
    description: 'Second planet from the Sun. It has a thick, toxic atmosphere filled with carbon dioxide.',
    moons: 0,
    au: 0.72,
    type: 'planet',
    meanLong: 181.98,
    dailyRate: 1.602
  },
  {
    id: 'earth',
    name: 'Earth',
    color: '#4F83CC',
    radius: 8.5,
    distance: 130,
    speed: 1, // Reference
    realRadius: '6,371 km',
    realDistance: '149.6 million km',
    orbitPeriod: '365.25 days',
    description: 'Our home. The only known planet in the universe to support life.',
    moons: 1,
    au: 1.0,
    type: 'planet',
    meanLong: 100.46,
    dailyRate: 0.9856
  },
  {
    id: 'mars',
    name: 'Mars',
    color: '#E27B58',
    radius: 5,
    distance: 170,
    speed: 0.531, // 365.25 / 687 days
    realRadius: '3,389.5 km',
    realDistance: '227.9 million km',
    orbitPeriod: '687 days',
    description: 'The Red Planet. Known for its iron oxide dust and potential for past water.',
    moons: 2,
    au: 1.52,
    type: 'planet',
    meanLong: 355.45,
    dailyRate: 0.524
  },
  {
    id: 'jupiter',
    name: 'Jupiter',
    color: '#D39C7E',
    radius: 25,
    distance: 240,
    speed: 0.084, // 1 / 11.86 years
    realRadius: '69,911 km',
    realDistance: '778.5 million km',
    orbitPeriod: '12 years',
    description: 'The largest planet in the Solar System. A gas giant with the Great Red Spot.',
    moons: 95,
    au: 5.2,
    type: 'planet',
    meanLong: 34.40,
    dailyRate: 0.083
  },
  {
    id: 'saturn',
    name: 'Saturn',
    color: '#C5AB6E',
    radius: 22,
    distance: 320,
    speed: 0.034, // 1 / 29.45 years
    realRadius: '58,232 km',
    realDistance: '1.4 billion km',
    orbitPeriod: '29 years',
    description: 'Famous for its prominent ring system. A gas giant composed mostly of hydrogen and helium.',
    moons: 146,
    au: 9.58,
    type: 'planet',
    meanLong: 49.94,
    dailyRate: 0.033
  },
  {
    id: 'uranus',
    name: 'Uranus',
    color: '#BBE1E4',
    radius: 14,
    distance: 400,
    speed: 0.012, // 1 / 84 years
    realRadius: '25,362 km',
    realDistance: '2.9 billion km',
    orbitPeriod: '84 years',
    description: 'An ice giant. It has the coldest planetary atmosphere in the Solar System.',
    moons: 27,
    au: 19.22,
    type: 'planet',
    meanLong: 313.23,
    dailyRate: 0.011
  },
  {
    id: 'neptune',
    name: 'Neptune',
    color: '#6081FF',
    radius: 13.5,
    distance: 470,
    speed: 0.006, // 1 / 165 years
    realRadius: '24,622 km',
    realDistance: '4.5 billion km',
    orbitPeriod: '165 years',
    description: 'The windiest planet. A dark, cold, and very windy ice giant.',
    moons: 14,
    au: 30.05,
    type: 'planet',
    meanLong: 304.88,
    dailyRate: 0.006
  },
  {
    id: 'pluto',
    name: 'Pluto',
    color: '#E6DBCA',
    radius: 3.5,
    distance: 530,
    speed: 0.004, // 1 / 248 years
    realRadius: '1,188 km',
    realDistance: '5.9 billion km',
    orbitPeriod: '248 years',
    description: 'A dwarf planet in the Kuiper belt. It has a complex system of five known moons.',
    moons: 5,
    au: 39.48,
    type: 'dwarf-planet',
    meanLong: 238.92,
    dailyRate: 0.004
  },
  {
    id: 'halley',
    name: "Halley's Comet",
    color: '#FFFFFF',
    radius: 2,
    distance: 300, // Semimajor axis for schematic
    realRadius: '11 km',
    realDistance: 'Varies (0.6 - 35 AU)',
    orbitPeriod: '75 years',
    description: 'The most famous short-period comet, visible from Earth every 75-76 years.',
    moons: 0,
    au: 17.8,
    eccentricity: 0.967,
    schematicEccentricity: 0.75,
    speed: -0.013,
    type: 'comet',
    meanLong: 180, // Approximate Mean Anomaly for 2025 (near Aphelion)
    dailyRate: 0.013 
  }
];