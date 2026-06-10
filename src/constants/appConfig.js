export const APP_STORAGE_KEY = 'ecotwin-ai-settings';

export const IMPACT_LABELS = {
  low: 'Low',
  moderate: 'Moderate',
  high: 'High',
  critical: 'Critical'
};

export const EMISSION_BANDS = [
  { max: 600, label: 'Low' },
  { max: 1200, label: 'Moderate' },
  { max: 2200, label: 'High' },
  { max: Infinity, label: 'Critical' }
];

export const RECOMMENDATION_LIMIT = 5;

export const LIMITS = {
  dailyKm: 500,
  monthlyFlights: 40,
  electricityKwhPerDay: 200,
  acHoursPerDay: 24,
  waterLitersPerDay: 2000,
  shoppingTripsPerMonth: 120,
  wasteKgPerWeek: 100,
  householdSize: 12
};
