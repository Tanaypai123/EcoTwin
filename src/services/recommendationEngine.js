import { RECOMMENDATION_IMPACTS } from '../constants/carbonFactors.js';
import { RECOMMENDATION_LIMIT } from '../constants/appConfig.js';

/**
 * Builds a recommendation entry.
 * Keeps recommendation construction in one place so the main generator remains easy to scan.
 * @param {string} id
 * @param {string} title
 * @param {string} description
 * @param {number} savingsRate
 * @returns {{ id: string, title: string, description: string, savingsRate: number }}
 */
function createRecommendation(id, title, description, savingsRate) {
  return { id, title, description, savingsRate };
}

/**
 * Generates personalized recommendations from the user's input profile.
 * @param {Record<string, unknown>} input
 * @returns {Array<{ id: string, title: string, description: string, savingsRate: number }>}
 */
export function generateRecommendations(input) {
  const recommendations = [];

  if (input.dailyCarKm > 10 || input.dailyRideShareKm > 0) {
    recommendations.push(createRecommendation(
      'transport',
      'Consolidate trips and replace short car journeys',
      'Batch errands, use public transit for repeat routes, and shift short trips to walking or cycling.',
      RECOMMENDATION_IMPACTS.transportOptimization
    ));
  }

  if (input.electricityKwhPerDay > 6) {
    recommendations.push(createRecommendation(
      'energy',
      'Reduce electricity demand during peak hours',
      'Use LEDs, standby power controls, and smart scheduling to lower daily electricity use.',
      RECOMMENDATION_IMPACTS.energyEfficiency
    ));
  }

  if (input.acHoursPerDay > 3) {
    recommendations.push(createRecommendation(
      'ac',
      'Optimize air conditioning usage',
      'Raise the thermostat slightly, improve insulation, and use fans before lowering the set point.',
      RECOMMENDATION_IMPACTS.acReduction
    ));
  }

  if (input.dietType === 'omnivore' || input.dietType === 'highMeat') {
    recommendations.push(createRecommendation(
      'diet',
      'Shift toward plant-forward meals',
      'Replace several animal-based meals each week with beans, grains, and vegetables.',
      RECOMMENDATION_IMPACTS.dietShift
    ));
  }

  if (input.waterLitersPerDay > 140) {
    recommendations.push(createRecommendation(
      'water',
      'Cut hot water and standby water waste',
      'Use low-flow fixtures, shorter showers, and cold-water washing when possible.',
      RECOMMENDATION_IMPACTS.waterConservation
    ));
  }

  if (input.shoppingTripsPerMonth > 4) {
    recommendations.push(createRecommendation(
      'shopping',
      'Buy less often and extend product life',
      'Plan purchases, prefer durable goods, and repair before replacing.',
      RECOMMENDATION_IMPACTS.shoppingReduction
    ));
  }

  if (input.wasteKgPerWeek > 3) {
    recommendations.push(createRecommendation(
      'waste',
      'Reduce landfill waste',
      'Separate recyclables, compost organics, and choose reusable containers.',
      RECOMMENDATION_IMPACTS.wasteReduction
    ));
  }

  return recommendations.slice(0, RECOMMENDATION_LIMIT);
}
