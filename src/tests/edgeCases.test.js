import { describe, expect, it } from 'vitest';
import { calculateCarbonResult } from '../services/carbonCalculator.js';
import { validateCarbonInput } from '../utils/validation.js';

describe('edge cases', () => {
  it('handles empty values without producing NaN', () => {
    const { values } = validateCarbonInput({});
    const result = calculateCarbonResult(values);

    expect(Number.isNaN(result.monthlyFootprint)).toBe(false);
    expect(Number.isNaN(result.annualFootprint)).toBe(false);
  });

  it('clamps extreme values to configured limits', () => {
    const { values } = validateCarbonInput({
      dailyCarKm: 9999,
      dailyPublicTransitKm: 9999,
      dailyRideShareKm: 9999,
      monthlyFlights: 999,
      electricityKwhPerDay: 9999,
      acHoursPerDay: 999,
      dietType: 'highMeat',
      waterLitersPerDay: 99999,
      shoppingTripsPerMonth: 999,
      wasteKgPerWeek: 9999,
      householdSize: 999
    });

    expect(values.dailyCarKm).toBe(500);
    expect(values.monthlyFlights).toBe(40);
    expect(values.electricityKwhPerDay).toBe(200);
    expect(values.householdSize).toBe(12);
  });

  it('treats negative values as safe minimums', () => {
    const { values } = validateCarbonInput({
      dailyCarKm: -20,
      monthlyFlights: -4,
      electricityKwhPerDay: -10,
      householdSize: -1
    });

    expect(values.dailyCarKm).toBe(0);
    expect(values.monthlyFlights).toBe(0);
    expect(values.electricityKwhPerDay).toBe(0);
    expect(values.householdSize).toBe(1);
  });
});
