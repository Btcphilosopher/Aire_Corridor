/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type CargoType = 'coal' | 'aggregates' | 'timber' | 'food';

export interface CargoDetails {
  id: CargoType;
  title: string;
  ratePerTonneMile: number;
  minShipment: number;
  description: string;
  longDescription: string;
  unit: string;
  imageUrl: string;
}

export interface RouteExample {
  origin: string;
  destination: string;
  distance: number;
  cargoType: CargoType;
  quantity: number;
  price: number;
}

export interface Location {
  id: string;
  name: string;
  county: string;
  description: string;
}

export interface TrackingStep {
  status: string;
  location: string;
  time: string;
  completed: boolean;
}

export interface TrackingInfo {
  code: string;
  origin: string;
  destination: string;
  cargo: string;
  quantity: number;
  status: string;
  estimatedArrival: string;
  progress: number;
  steps: TrackingStep[];
}
