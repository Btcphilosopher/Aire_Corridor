/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CargoDetails, Location, RouteExample, TrackingInfo } from './types';

export const locations: Location[] = [
  { id: 'leeds', name: 'Leeds Dock', county: 'West Yorkshire', description: 'Core inland shipping terminal with dynamic loading systems.' },
  { id: 'castleford', name: 'Castleford Port', county: 'West Yorkshire', description: 'Strategic intersection junction for transshipment cargo.' },
  { id: 'goole', name: 'Goole Inland Port', county: 'East Yorkshire', description: 'UK’s premier inland port linking directly to the Humber Estuary.' },
  { id: 'sheffield', name: 'Sheffield Basin', county: 'South Yorkshire', description: 'Industrial cargo hub for steel, aggregates, and heavy engineering.' },
  { id: 'york', name: 'York Wharves', county: 'North Yorkshire', description: 'Historic river quay optimized for light bulk and sustainable food distribution.' },
  { id: 'liverpool', name: 'Liverpool Port', county: 'Merseyside', description: 'Major deepwater maritime gateway serving international channels.' },
];

export const cargoTypes: CargoDetails[] = [
  {
    id: 'coal',
    title: 'COAL',
    ratePerTonneMile: 0.011,
    minShipment: 250,
    description: 'Ideal for power generation, industrial use and distribution.',
    longDescription: 'High-density dry bulk transport utilizing dust-suppressed cargo holds. Our barges feature automated covers to preserve cargo integrity and prevent environmental escape.',
    unit: 't-mile',
    imageUrl: 'https://images.unsplash.com/photo-1518364538800-6bcb3f25da49?auto=format&fit=crop&w=600&q=80', // Coal / dark mineral piles
  },
  {
    id: 'aggregates',
    title: 'ORE & AGGREGATES',
    ratePerTonneMile: 0.010,
    minShipment: 500,
    description: 'Iron ore, sand, gravel, stone and other aggregates.',
    longDescription: 'Sands, crushed rock, granite, and ores transported efficiently. Our high-capacity hopper barges are optimized for rapid clam-shell grab crane discharge.',
    unit: 't-mile',
    imageUrl: 'https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?auto=format&fit=crop&w=600&q=80', // Gravel / stones / mining
  },
  {
    id: 'timber',
    title: 'LUMBER & TIMBER',
    ratePerTonneMile: 0.013,
    minShipment: 100,
    description: 'Sustainable transport for raw timber and processed wood.',
    longDescription: 'Log bundles, timber planks, and wood pulp loaded via onboard cranes. Protected timber berths secure structural materials from moisture and salt air.',
    unit: 't-mile',
    imageUrl: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=600&q=80', // Wood logs / forestry / nature
  },
  {
    id: 'food',
    title: 'FOOD & DRINK',
    ratePerTonneMile: 0.015,
    minShipment: 50,
    description: 'Bulk food and beverage ingredients and products.',
    longDescription: 'Sacks of grain, flour, malts, and food-grade cargo. Climate-controlled cargo zones maintain dry, low-humidity air to prevent spoilage.',
    unit: 't-mile',
    imageUrl: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80', // Grains, flour, sacks
  }
];

// Distance matrix in miles (Symmetrical)
const distanceMap: Record<string, number> = {
  'Leeds Dock-Liverpool Port': 127,
  'Leeds Dock-Goole Inland Port': 28,
  'Leeds Dock-Castleford Port': 12,
  'Leeds Dock-Sheffield Basin': 45,
  'Leeds Dock-York Wharves': 35,
  'Castleford Port-Goole Inland Port': 16,
  'Castleford Port-Liverpool Port': 139,
  'Castleford Port-Sheffield Basin': 33,
  'Castleford Port-York Wharves': 25,
  'Goole Inland Port-Sheffield Basin': 49,
  'Goole Inland Port-York Wharves': 22,
  'Goole Inland Port-Liverpool Port': 155,
  'Sheffield Basin-York Wharves': 58,
  'Sheffield Basin-Liverpool Port': 110,
  'York Wharves-Liverpool Port': 162,
};

export function getDistance(origin: string, destination: string): number {
  if (origin === destination) return 0;
  
  const key1 = `${origin}-${destination}`;
  const key2 = `${destination}-${origin}`;
  
  if (distanceMap[key1] !== undefined) return distanceMap[key1];
  if (distanceMap[key2] !== undefined) return distanceMap[key2];
  
  // Fallback fallback calculation
  return 42;
}

export const exampleRoutes: RouteExample[] = [
  {
    origin: 'Leeds Dock',
    destination: 'Liverpool Port',
    distance: 127,
    cargoType: 'coal',
    quantity: 1000,
    price: 1397,
  },
  {
    origin: 'Leeds Dock',
    destination: 'Liverpool Port',
    distance: 127,
    cargoType: 'aggregates',
    quantity: 1000,
    price: 1270,
  },
  {
    origin: 'Leeds Dock',
    destination: 'Liverpool Port',
    distance: 127,
    cargoType: 'timber',
    quantity: 500,
    price: 826,
  },
  {
    origin: 'Leeds Dock',
    destination: 'Liverpool Port',
    distance: 127,
    cargoType: 'food',
    quantity: 300,
    price: 571,
  },
];

export const mockTrackingData: Record<string, TrackingInfo> = {
  'AIRE-07': {
    code: 'AIRE-07',
    origin: 'Leeds Dock',
    destination: 'Goole Inland Port',
    cargo: 'Ore & Aggregates',
    quantity: 1200,
    status: 'In Transit',
    estimatedArrival: 'Today, 18:30',
    progress: 75,
    steps: [
      { status: 'Departed Port', location: 'Leeds Dock', time: '08:00', completed: true },
      { status: 'Passed Lock 4', location: 'Castleford', time: '11:15', completed: true },
      { status: 'Cruising Aire Corridor', location: 'Eggborough Reach', time: '14:20', completed: true },
      { status: 'Scheduled Arrival', location: 'Goole Inland Port', time: '18:30', completed: false },
    ]
  },
  'AVIP-01': {
    code: 'AVIP-01',
    origin: 'Sheffield Basin',
    destination: 'Leeds Dock',
    cargo: 'Lumber & Timber',
    quantity: 650,
    status: 'Loading',
    estimatedArrival: 'Tomorrow, 14:00',
    progress: 25,
    steps: [
      { status: 'Barge Docked', location: 'Sheffield Basin', time: 'Yesterday, 17:00', completed: true },
      { status: 'Manifest Verified', location: 'Sheffield Basin Office', time: '09:00', completed: true },
      { status: 'Loading Cargo', location: 'Sheffield Basin Dock 2', time: 'Active Now', completed: false },
      { status: 'Scheduled Departure', location: 'Sheffield Basin', time: 'Tomorrow, 06:00', completed: false },
    ]
  },
  'AC-9922': {
    code: 'AC-9922',
    origin: 'York Wharves',
    destination: 'Liverpool Port',
    cargo: 'Food & Drink',
    quantity: 400,
    status: 'Completed',
    estimatedArrival: 'Completed',
    progress: 100,
    steps: [
      { status: 'Departed Port', location: 'York Wharves', time: 'July 9, 07:00', completed: true },
      { status: 'Humber Junction Transit', location: 'Goole Passage', time: 'July 9, 15:30', completed: true },
      { status: 'Inland Waterway Cleared', location: 'Manchester Link', time: 'July 10, 11:20', completed: true },
      { status: 'Discharged Cargo', location: 'Liverpool Port Berth 5', time: 'July 11, 09:15', completed: true },
    ]
  }
};
