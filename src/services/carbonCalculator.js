import {
  CONSUMPTION_FACTORS,
  ENERGY_FACTORS,
  IMPACT_THRESHOLDS,
  LIFESTYLE_FACTORS,
  TRANSPORT_FACTORS
} from '../constants/carbonFactors.js';
import { formatKgCo2 } from '../utils/formatters.js';

const MONTHS_PER_YEAR = 12;
const DAYS_PER_MONTH = 30;
const WEEKS_PER_MONTH = 4.345;
const HOURS_PER_DAY = 24;
const FLIGHT_DISTANCE_PER_TRIP_KM = 1100;

/**
 * Calculates transport emissions for a full month.
 * @param {{ dailyCarKm: number, dailyPublicTransitKm: number, dailyRideShareKm: number, monthlyFlights: number }} input
 * @returns {number}
 */
export function calculateTransportMonthly(input) {
  const dailyGroundKm = input.dailyCarKm * TRANSPORT_FACTORS.carKm
    + input.dailyPublicTransitKm * TRANSPORT_FACTORS.publicTransitKm
    + input.dailyRideShareKm * TRANSPORT_FACTORS.rideshareKm;

  const monthlyGround = dailyGroundKm * DAYS_PER_MONTH;
  const monthlyFlights = input.monthlyFlights * FLIGHT_DISTANCE_PER_TRIP_KM * TRANSPORT_FACTORS.flightKm;
  return monthlyGround + monthlyFlights;
}

/**
 * Calculates household energy emissions for a full month.
 * @param {{ electricityKwhPerDay: number, acHoursPerDay: number, waterLitersPerDay: number }} input
 * @returns {number}
 */
export function calculateEnergyMonthly(input) {
  const electricity = input.electricityKwhPerDay * DAYS_PER_MONTH * ENERGY_FACTORS.electricityKwh;
  const ac = input.acHoursPerDay * DAYS_PER_MONTH * ENERGY_FACTORS.acHour;
  const water = input.waterLitersPerDay * DAYS_PER_MONTH * ENERGY_FACTORS.waterLiter;
  return electricity + ac + water;
}

/**
 * Calculates food emissions for a full month.
 * @param {{ dietType: string }} input
 * @returns {number}
 */
export function calculateFoodMonthly(input) {
  const dietFactor = LIFESTYLE_FACTORS[input.dietType] ?? LIFESTYLE_FACTORS.omnivore;
  return dietFactor * DAYS_PER_MONTH;
}

/**
 * Calculates consumption emissions for a full month.
 * @param {{ shoppingTripsPerMonth: number, wasteKgPerWeek: number }} input
 * @returns {number}
 */
export function calculateConsumptionMonthly(input) {
  const shopping = input.shoppingTripsPerMonth * CONSUMPTION_FACTORS.shoppingTrip;
  const waste = input.wasteKgPerWeek * WEEKS_PER_MONTH * CONSUMPTION_FACTORS.wasteKg;
  return shopping + waste;
}

/**
 * Calculates the full monthly footprint from an input object.
 * @param {{ dailyCarKm: number, dailyPublicTransitKm: number, dailyRideShareKm: number, monthlyFlights: number, electricityKwhPerDay: number, acHoursPerDay: number, dietType: string, waterLitersPerDay: number, shoppingTripsPerMonth: number, wasteKgPerWeek: number }} input
 * @returns {number}
 */
export function calculateMonthlyFootprint(input) {
  return calculateTransportMonthly(input)
    + calculateEnergyMonthly(input)
    + calculateFoodMonthly(input)
    + calculateConsumptionMonthly(input);
}

/**
 * Calculates annual footprint from a monthly footprint.
 * @param {number} monthlyFootprint
 * @returns {number}
 */
export function calculateAnnualFootprint(monthlyFootprint) {
  return monthlyFootprint * MONTHS_PER_YEAR;
}

/**
 * Classifies the monthly footprint into an impact band.
 * @param {number} monthlyFootprint
 * @returns {string}
 */
export function classifyImpact(monthlyFootprint) {
  if (monthlyFootprint <= IMPACT_THRESHOLDS.lowMonthlyKg) {
    return 'Low';
  }

  if (monthlyFootprint <= IMPACT_THRESHOLDS.moderateMonthlyKg) {
    return 'Moderate';
  }

  if (monthlyFootprint <= IMPACT_THRESHOLDS.highMonthlyKg) {
    return 'High';
  }

  return 'Critical';
}

/**
 * Builds a breakdown of carbon sources.
 * @param {Record<string, unknown>} input
 * @returns {Array<{ label: string, value: number }>}
 */
export function buildBreakdown(input) {
  return [
    { label: 'Transportation', value: calculateTransportMonthly(input) },
    { label: 'Energy', value: calculateEnergyMonthly(input) },
    { label: 'Food', value: calculateFoodMonthly(input) },
    { label: 'Shopping & Waste', value: calculateConsumptionMonthly(input) }
  ];
}

/**
 * Creates the canonical carbon result object.
 * @param {Record<string, unknown>} input
 * @returns {{ monthlyFootprint: number, annualFootprint: number, impact: string, breakdown: Array<{ label: string, value: number }>, monthlyLabel: string, annualLabel: string }}
 */
export function calculateCarbonResult(input) {
  const monthlyFootprint = calculateMonthlyFootprint(input);
  const annualFootprint = calculateAnnualFootprint(monthlyFootprint);

  return {
    monthlyFootprint,
    annualFootprint,
    impact: classifyImpact(monthlyFootprint),
    breakdown: buildBreakdown(input),
    monthlyLabel: formatKgCo2(monthlyFootprint),
    annualLabel: formatKgCo2(annualFootprint)
  };
}
