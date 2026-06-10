import { LIMITS } from '../constants/appConfig.js';

/**
 * Safely converts a raw form value into a finite number.
 * @param {unknown} value
 * @param {number} fallback
 * @returns {number}
 */
export function toFiniteNumber(value, fallback = 0) {
  const parsed = typeof value === 'number' ? value : Number.parseFloat(String(value));
  return Number.isFinite(parsed) ? parsed : fallback;
}

/**
 * Clamps a number to a safe range.
 * @param {number} value
 * @param {number} min
 * @param {number} max
 * @returns {number}
 */
export function clampNumber(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

/**
 * Normalizes and validates a numeric input.
 * @param {unknown} value
 * @param {{ min?: number, max?: number, integer?: boolean, fallback?: number }} options
 * @returns {{ value: number, error: string }}
 */
export function validateNumericInput(value, options = {}) {
  const { min = 0, max = Number.POSITIVE_INFINITY, integer = false, fallback = 0 } = options;
  const numericValue = toFiniteNumber(value, fallback);

  if (!Number.isFinite(numericValue)) {
    return { value: fallback, error: 'Please enter a valid number.' };
  }

  const normalized = integer ? Math.round(numericValue) : numericValue;

  if (normalized < min) {
    return { value: min, error: `Value must be at least ${min}.` };
  }

  if (normalized > max) {
    return { value: max, error: `Value must be at most ${max}.` };
  }

  return { value: normalized, error: '' };
}

/**
 * Validates the full EcoTwin input object.
 * @param {Record<string, unknown>} input
 * @returns {{ values: Record<string, unknown>, errors: Record<string, string> }}
 */
export function validateCarbonInput(input) {
  const values = {
    dailyCarKm: validateNumericInput(input.dailyCarKm, { min: 0, max: LIMITS.dailyKm }).value,
    dailyPublicTransitKm: validateNumericInput(input.dailyPublicTransitKm, { min: 0, max: LIMITS.dailyKm }).value,
    dailyRideShareKm: validateNumericInput(input.dailyRideShareKm, { min: 0, max: LIMITS.dailyKm }).value,
    monthlyFlights: validateNumericInput(input.monthlyFlights, { min: 0, max: LIMITS.monthlyFlights, integer: true }).value,
    electricityKwhPerDay: validateNumericInput(input.electricityKwhPerDay, { min: 0, max: LIMITS.electricityKwhPerDay }).value,
    acHoursPerDay: validateNumericInput(input.acHoursPerDay, { min: 0, max: LIMITS.acHoursPerDay }).value,
    dietType: typeof input.dietType === 'string' ? input.dietType : 'omnivore',
    waterLitersPerDay: validateNumericInput(input.waterLitersPerDay, { min: 0, max: LIMITS.waterLitersPerDay }).value,
    shoppingTripsPerMonth: validateNumericInput(input.shoppingTripsPerMonth, { min: 0, max: LIMITS.shoppingTripsPerMonth, integer: true }).value,
    wasteKgPerWeek: validateNumericInput(input.wasteKgPerWeek, { min: 0, max: LIMITS.wasteKgPerWeek }).value,
    householdSize: validateNumericInput(input.householdSize, { min: 1, max: LIMITS.householdSize, integer: true, fallback: 1 }).value
  };

  const errors = {};

  if (!['vegan', 'vegetarian', 'pescatarian', 'omnivore', 'highMeat'].includes(values.dietType)) {
    errors.dietType = 'Select a diet profile.';
    values.dietType = 'omnivore';
  }

  return { values, errors };
}
