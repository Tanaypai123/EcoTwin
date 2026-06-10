import { calculateCarbonResult } from './carbonCalculator.js';
import { generateRecommendations } from './recommendationEngine.js';
import { ENERGY_FACTORS } from '../constants/carbonFactors.js';

const GREEN_MAX_REDUCTION = 0.42;
const CURRENT_DRIFT_RATE = 0.03;
const TREE_ABSORPTION_KG_PER_YEAR = 21.77;
const ENERGY_COST_PER_KWH = 0.16;

/**
 * Estimates the annual carbon reduction potential from recommendations.
 * @param {Array<{ savingsRate: number }>} recommendations
 * @returns {number}
 */
export function estimateReductionRate(recommendations) {
  return recommendations.reduce((total, recommendation) => total + recommendation.savingsRate, 0);
}

/**
 * Projects the current future and a greener future for one year.
 * @param {Record<string, unknown>} input
 * @param {ReturnType<typeof calculateCarbonResult>} [currentResult]
 * @param {Array<{ savingsRate: number }>} [recommendationList]
 * @returns {{ current: ReturnType<typeof calculateCarbonResult>, green: ReturnType<typeof calculateCarbonResult>, reductionRate: number, co2Saved: number, treesEquivalent: number, energySavingsKwh: number, costSavings: number, recommendations: Array<{ savingsRate: number }> }}
 */
export function projectFutures(input, currentResult, recommendationList) {
  const current = currentResult ?? calculateCarbonResult(input);
  const recommendations = recommendationList ?? generateRecommendations(input);
  const reductionRate = Math.min(estimateReductionRate(recommendations), GREEN_MAX_REDUCTION);
  const currentAnnualProjection = current.annualFootprint * (1 + CURRENT_DRIFT_RATE);
  const greenAnnualProjection = currentAnnualProjection * (1 - reductionRate);
  const co2Saved = Math.max(currentAnnualProjection - greenAnnualProjection, 0);

  return {
    current: {
      ...current,
      annualFootprint: currentAnnualProjection,
      annualLabel: `${currentAnnualProjection.toFixed(1)} kg CO₂`
    },
    green: {
      ...current,
      annualFootprint: greenAnnualProjection,
      annualLabel: `${greenAnnualProjection.toFixed(1)} kg CO₂`
    },
    reductionRate,
    co2Saved,
    treesEquivalent: co2Saved / TREE_ABSORPTION_KG_PER_YEAR,
    energySavingsKwh: co2Saved / ENERGY_FACTORS.electricityKwh,
    costSavings: (co2Saved / ENERGY_FACTORS.electricityKwh) * ENERGY_COST_PER_KWH,
    recommendations
  };
}
