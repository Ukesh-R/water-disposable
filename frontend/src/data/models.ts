export type WaterStressLevel = 'Low' | 'Moderate' | 'High' | 'Critical';
export type AlertSeverity = 'Critical' | 'Warning' | 'Info';
export type AlertCategory = 'Reservoir' | 'Groundwater' | 'Rainfall' | 'Water Stress' | 'Drought Risk';

export interface StateData {
  id: string;
  name: string;
  waterAvailabilityPercentage: number;
  reservoirStoragePercentage: number;
  groundwaterLevelPercentage: number;
  rainfallDeviationPercentage: number;
  stressLevel: WaterStressLevel;
  trend: 'up' | 'down' | 'stable';
}

export interface DistrictData {
  id: string;
  stateId: string;
  name: string;
  availabilityPercentage: number;
  groundwaterPercentage: number;
  rainfallDeviation: number;
  stressLevel: WaterStressLevel;
}

export interface ReservoirData {
  id: string;
  name: string;
  stateId: string;
  stateName: string;
  capacityBcm: number;
  currentStorageBcm: number;
  percentageFull: number;
  historicalAveragePercentage: number;
  status: 'Normal' | 'Below Normal' | 'Critical' | 'Above Normal';
  trend: 'up' | 'down' | 'stable';
}

export interface GroundwaterData {
  id: string;
  stateId: string;
  stateName: string;
  currentLevel: number;
  normalLevel: number;
  deviation: number;
  stress: WaterStressLevel;
  trend: 'up' | 'down' | 'stable';
}

export interface AlertData {
  id: string;
  region: string; // state or district name
  category: AlertCategory;
  severity: AlertSeverity;
  message: string;
  detectedAt: string; // ISO date string
  status: 'Active' | 'Resolved';
}

export interface NationalTrendData {
  month: string;
  waterAvailability: number;
  reservoirStorage: number;
  groundwaterIndex: number;
}
