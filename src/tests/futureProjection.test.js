import { describe, expect, it } from 'vitest';
import { defaultInput } from '../data/defaultInput.js';
import { projectFutures } from '../services/futureProjection.js';

describe('futureProjection', () => {
  it('projects a greener future with lower annual emissions', () => {
    const projection = projectFutures(defaultInput);

    expect(projection.current.annualFootprint).toBeGreaterThan(projection.green.annualFootprint);
    expect(projection.co2Saved).toBeGreaterThan(0);
    expect(projection.reductionRate).toBeCloseTo(0.42, 2);
    expect(projection.treesEquivalent).toBeGreaterThan(0);
    expect(projection.energySavingsKwh).toBeGreaterThan(0);
    expect(projection.costSavings).toBeGreaterThan(0);
  });
});
