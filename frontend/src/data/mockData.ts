import type { AlertData, DistrictData, NationalTrendData, ReservoirData, StateData } from './models';

export const mockStates: StateData[] = [
  { id: 'tn', name: 'Tamil Nadu', waterAvailabilityPercentage: 62, reservoirStoragePercentage: 55, groundwaterLevelPercentage: 60, rainfallDeviationPercentage: -12, stressLevel: 'High', trend: 'down' },
  { id: 'kl', name: 'Kerala', waterAvailabilityPercentage: 85, reservoirStoragePercentage: 80, groundwaterLevelPercentage: 90, rainfallDeviationPercentage: 5, stressLevel: 'Low', trend: 'stable' },
  { id: 'ka', name: 'Karnataka', waterAvailabilityPercentage: 68, reservoirStoragePercentage: 65, groundwaterLevelPercentage: 70, rainfallDeviationPercentage: -5, stressLevel: 'Moderate', trend: 'stable' },
  { id: 'mh', name: 'Maharashtra', waterAvailabilityPercentage: 72, reservoirStoragePercentage: 68, groundwaterLevelPercentage: 75, rainfallDeviationPercentage: 2, stressLevel: 'Moderate', trend: 'up' },
  { id: 'gj', name: 'Gujarat', waterAvailabilityPercentage: 55, reservoirStoragePercentage: 45, groundwaterLevelPercentage: 50, rainfallDeviationPercentage: -20, stressLevel: 'High', trend: 'down' },
  { id: 'rj', name: 'Rajasthan', waterAvailabilityPercentage: 45, reservoirStoragePercentage: 35, groundwaterLevelPercentage: 40, rainfallDeviationPercentage: -25, stressLevel: 'Critical', trend: 'down' },
  { id: 'mp', name: 'Madhya Pradesh', waterAvailabilityPercentage: 78, reservoirStoragePercentage: 75, groundwaterLevelPercentage: 80, rainfallDeviationPercentage: 8, stressLevel: 'Low', trend: 'up' },
  { id: 'up', name: 'Uttar Pradesh', waterAvailabilityPercentage: 65, reservoirStoragePercentage: 60, groundwaterLevelPercentage: 55, rainfallDeviationPercentage: -10, stressLevel: 'Moderate', trend: 'down' },
  { id: 'ap', name: 'Andhra Pradesh', waterAvailabilityPercentage: 60, reservoirStoragePercentage: 58, groundwaterLevelPercentage: 62, rainfallDeviationPercentage: -8, stressLevel: 'High', trend: 'stable' },
  { id: 'ts', name: 'Telangana', waterAvailabilityPercentage: 70, reservoirStoragePercentage: 72, groundwaterLevelPercentage: 68, rainfallDeviationPercentage: 4, stressLevel: 'Moderate', trend: 'up' },
  { id: 'or', name: 'Odisha', waterAvailabilityPercentage: 82, reservoirStoragePercentage: 78, groundwaterLevelPercentage: 85, rainfallDeviationPercentage: 10, stressLevel: 'Low', trend: 'up' },
  { id: 'wb', name: 'West Bengal', waterAvailabilityPercentage: 88, reservoirStoragePercentage: 85, groundwaterLevelPercentage: 90, rainfallDeviationPercentage: 15, stressLevel: 'Low', trend: 'stable' },
  { id: 'bh', name: 'Bihar', waterAvailabilityPercentage: 75, reservoirStoragePercentage: 70, groundwaterLevelPercentage: 80, rainfallDeviationPercentage: 5, stressLevel: 'Low', trend: 'stable' },
  { id: 'jh', name: 'Jharkhand', waterAvailabilityPercentage: 72, reservoirStoragePercentage: 68, groundwaterLevelPercentage: 75, rainfallDeviationPercentage: 2, stressLevel: 'Moderate', trend: 'stable' },
  { id: 'cg', name: 'Chhattisgarh', waterAvailabilityPercentage: 80, reservoirStoragePercentage: 78, groundwaterLevelPercentage: 82, rainfallDeviationPercentage: 6, stressLevel: 'Low', trend: 'up' },
  { id: 'uk', name: 'Uttarakhand', waterAvailabilityPercentage: 85, reservoirStoragePercentage: 82, groundwaterLevelPercentage: 88, rainfallDeviationPercentage: 12, stressLevel: 'Low', trend: 'up' },
  { id: 'hp', name: 'Himachal Pradesh', waterAvailabilityPercentage: 88, reservoirStoragePercentage: 85, groundwaterLevelPercentage: 90, rainfallDeviationPercentage: 15, stressLevel: 'Low', trend: 'stable' },
  { id: 'pb', name: 'Punjab', waterAvailabilityPercentage: 58, reservoirStoragePercentage: 55, groundwaterLevelPercentage: 45, rainfallDeviationPercentage: -15, stressLevel: 'High', trend: 'down' },
  { id: 'hr', name: 'Haryana', waterAvailabilityPercentage: 55, reservoirStoragePercentage: 50, groundwaterLevelPercentage: 40, rainfallDeviationPercentage: -18, stressLevel: 'High', trend: 'down' },
  { id: 'as', name: 'Assam', waterAvailabilityPercentage: 92, reservoirStoragePercentage: 90, groundwaterLevelPercentage: 95, rainfallDeviationPercentage: 20, stressLevel: 'Low', trend: 'stable' }
];

export const mockDistricts: DistrictData[] = [
  { id: 'tn-che', stateId: 'tn', name: 'Chennai', availabilityPercentage: 45, groundwaterPercentage: 35, rainfallDeviation: -25, stressLevel: 'Critical' },
  { id: 'tn-cbe', stateId: 'tn', name: 'Coimbatore', availabilityPercentage: 55, groundwaterPercentage: 50, rainfallDeviation: -15, stressLevel: 'High' },
  { id: 'tn-sal', stateId: 'tn', name: 'Salem', availabilityPercentage: 60, groundwaterPercentage: 58, rainfallDeviation: -10, stressLevel: 'Moderate' },
  { id: 'tn-mad', stateId: 'tn', name: 'Madurai', availabilityPercentage: 50, groundwaterPercentage: 45, rainfallDeviation: -20, stressLevel: 'High' },
  { id: 'tn-tri', stateId: 'tn', name: 'Trichy', availabilityPercentage: 65, groundwaterPercentage: 62, rainfallDeviation: -5, stressLevel: 'Moderate' },
  { id: 'tn-ero', stateId: 'tn', name: 'Erode', availabilityPercentage: 68, groundwaterPercentage: 65, rainfallDeviation: -2, stressLevel: 'Moderate' },
  { id: 'tn-tir', stateId: 'tn', name: 'Tiruppur', availabilityPercentage: 52, groundwaterPercentage: 48, rainfallDeviation: -18, stressLevel: 'High' },
  { id: 'tn-tha', stateId: 'tn', name: 'Thanjavur', availabilityPercentage: 75, groundwaterPercentage: 70, rainfallDeviation: 5, stressLevel: 'Low' },
  { id: 'tn-tiv', stateId: 'tn', name: 'Tirunelveli', availabilityPercentage: 58, groundwaterPercentage: 55, rainfallDeviation: -12, stressLevel: 'Moderate' },
  { id: 'tn-vel', stateId: 'tn', name: 'Vellore', availabilityPercentage: 48, groundwaterPercentage: 42, rainfallDeviation: -22, stressLevel: 'Critical' },
];

export const mockReservoirs: ReservoirData[] = [
  { id: 'res-1', name: 'Mettur Dam', stateId: 'tn', stateName: 'Tamil Nadu', capacityBcm: 2.64, currentStorageBcm: 1.15, percentageFull: 43.5, historicalAveragePercentage: 55, status: 'Below Normal', trend: 'down' },
  { id: 'res-2', name: 'Bhavanisagar', stateId: 'tn', stateName: 'Tamil Nadu', capacityBcm: 0.92, currentStorageBcm: 0.45, percentageFull: 48.9, historicalAveragePercentage: 60, status: 'Below Normal', trend: 'down' },
  { id: 'res-3', name: 'Krishna Raja Sagara', stateId: 'ka', stateName: 'Karnataka', capacityBcm: 1.4, currentStorageBcm: 0.85, percentageFull: 60.7, historicalAveragePercentage: 65, status: 'Normal', trend: 'stable' },
  { id: 'res-4', name: 'Tungabhadra', stateId: 'ka', stateName: 'Karnataka', capacityBcm: 2.85, currentStorageBcm: 1.9, percentageFull: 66.6, historicalAveragePercentage: 68, status: 'Normal', trend: 'up' },
  { id: 'res-5', name: 'Srisailam', stateId: 'ap', stateName: 'Andhra Pradesh', capacityBcm: 6.09, currentStorageBcm: 3.5, percentageFull: 57.4, historicalAveragePercentage: 62, status: 'Below Normal', trend: 'stable' },
  { id: 'res-6', name: 'Nagarjuna Sagar', stateId: 'ts', stateName: 'Telangana', capacityBcm: 8.84, currentStorageBcm: 5.2, percentageFull: 58.8, historicalAveragePercentage: 65, status: 'Below Normal', trend: 'up' },
  { id: 'res-7', name: 'Hirakud', stateId: 'or', stateName: 'Odisha', capacityBcm: 5.89, currentStorageBcm: 4.8, percentageFull: 81.4, historicalAveragePercentage: 75, status: 'Above Normal', trend: 'up' },
  { id: 'res-8', name: 'Ukai', stateId: 'gj', stateName: 'Gujarat', capacityBcm: 7.41, currentStorageBcm: 3.1, percentageFull: 41.8, historicalAveragePercentage: 55, status: 'Below Normal', trend: 'down' },
  { id: 'res-9', name: 'Tehri', stateId: 'uk', stateName: 'Uttarakhand', capacityBcm: 2.61, currentStorageBcm: 2.2, percentageFull: 84.2, historicalAveragePercentage: 78, status: 'Above Normal', trend: 'up' },
  { id: 'res-10', name: 'Sardar Sarovar', stateId: 'gj', stateName: 'Gujarat', capacityBcm: 5.8, currentStorageBcm: 3.4, percentageFull: 58.6, historicalAveragePercentage: 65, status: 'Below Normal', trend: 'stable' },
];

export const mockAlerts: AlertData[] = [
  { id: 'alt-1', region: 'Chennai, Tamil Nadu', category: 'Groundwater', severity: 'Critical', message: 'Groundwater level 32% below normal', detectedAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(), status: 'Active' },
  { id: 'alt-2', region: 'Rajasthan', category: 'Reservoir', severity: 'Warning', message: 'Storage 21% below seasonal average', detectedAt: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(), status: 'Active' },
  { id: 'alt-3', region: 'Vellore, Tamil Nadu', category: 'Water Stress', severity: 'Critical', message: 'Severe drinking water shortage risk', detectedAt: new Date(Date.now() - 1000 * 60 * 60 * 12).toISOString(), status: 'Active' },
  { id: 'alt-4', region: 'Gujarat', category: 'Rainfall', severity: 'Warning', message: 'Rainfall deficit of 20% affecting crops', detectedAt: new Date(Date.now() - 1000 * 60 * 60 * 72).toISOString(), status: 'Active' },
  { id: 'alt-5', region: 'Punjab', category: 'Groundwater', severity: 'Warning', message: 'Over-extraction leading to rapid depletion', detectedAt: new Date(Date.now() - 1000 * 60 * 60 * 96).toISOString(), status: 'Active' },
  { id: 'alt-6', region: 'Kerala', category: 'Rainfall', severity: 'Info', message: 'Normal rainfall reported', detectedAt: new Date(Date.now() - 1000 * 60 * 60 * 120).toISOString(), status: 'Resolved' },
];

export const mockNationalTrends: NationalTrendData[] = [
  { month: 'Jan', waterAvailability: 85, reservoirStorage: 82, groundwaterIndex: 88 },
  { month: 'Feb', waterAvailability: 82, reservoirStorage: 78, groundwaterIndex: 85 },
  { month: 'Mar', waterAvailability: 78, reservoirStorage: 72, groundwaterIndex: 80 },
  { month: 'Apr', waterAvailability: 72, reservoirStorage: 65, groundwaterIndex: 75 },
  { month: 'May', waterAvailability: 65, reservoirStorage: 55, groundwaterIndex: 68 },
  { month: 'Jun', waterAvailability: 58, reservoirStorage: 45, groundwaterIndex: 62 },
  { month: 'Jul', waterAvailability: 68, reservoirStorage: 58, groundwaterIndex: 65 },
  { month: 'Aug', waterAvailability: 78, reservoirStorage: 72, groundwaterIndex: 75 },
  { month: 'Sep', waterAvailability: 85, reservoirStorage: 85, groundwaterIndex: 82 },
  { month: 'Oct', waterAvailability: 88, reservoirStorage: 88, groundwaterIndex: 85 },
  { month: 'Nov', waterAvailability: 86, reservoirStorage: 86, groundwaterIndex: 84 },
  { month: 'Dec', waterAvailability: 85, reservoirStorage: 84, groundwaterIndex: 86 },
];
