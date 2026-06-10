import React, { memo } from 'react';
import { formatCurrency, formatNumber, formatTonsCo2 } from '../utils/formatters.js';

/**
 * Renders the current and sustainable future projection panels.
 * Shows the one-year baseline and reduced-carbon future side by side using the same derived projection data.
 * @param {{ current: { annualFootprint: number, impact: string }, green: { annualFootprint: number, impact: string }, co2Saved: number, treesEquivalent: number, energySavingsKwh: number, costSavings: number, reductionRate: number }} props
 * @returns {import('react').JSX.Element}
 */
export const FutureComparison = memo(function FutureComparison({ current, green, co2Saved, treesEquivalent, energySavingsKwh, costSavings, reductionRate }) {
  return (
    <section className="panel comparison" aria-labelledby="future-comparison-title">
      <div className="panel__header">
        <h2 id="future-comparison-title">Two futures after one year</h2>
        <p>The sustainable path uses your personalized recommendations to project the difference a year from now.</p>
      </div>

      <div className="comparison__grid">
        <article className="comparison__card">
          <p className="comparison__eyebrow">Current Lifestyle Future</p>
          <h3>{formatTonsCo2(current.annualFootprint / 1000)}</h3>
          <p className="comparison__impact">Impact: {current.impact}</p>
        </article>

        <article className="comparison__card comparison__card--green">
          <p className="comparison__eyebrow">Sustainable Lifestyle Future</p>
          <h3>{formatTonsCo2(green.annualFootprint / 1000)}</h3>
          <p className="comparison__impact">Impact: {green.impact}</p>
        </article>
      </div>

      <div className="comparison__stats" aria-label="Future savings summary">
        <div><span>CO₂ saved</span><strong>{formatTonsCo2(co2Saved / 1000)}</strong></div>
        <div><span>Trees equivalent</span><strong>{formatNumber(treesEquivalent)}</strong></div>
        <div><span>Energy savings</span><strong>{formatNumber(energySavingsKwh)} kWh</strong></div>
        <div><span>Estimated cost savings</span><strong>{formatCurrency(costSavings)}</strong></div>
        <div><span>Reduction rate</span><strong>{Math.round(reductionRate * 100)}%</strong></div>
      </div>
    </section>
  );
});
