import React, { memo } from 'react';
import { MetricCard } from './MetricCard.jsx';
import { formatNumber } from '../utils/formatters.js';

/**
 * Renders the top-line footprint summary.
 * Groups the monthly total, annual total, impact label, and category breakdown into one accessible panel.
 * @param {{ monthlyFootprint: number, annualFootprint: number, impact: string, breakdown: Array<{ label: string, value: number }> }} props
 * @returns {import('react').JSX.Element}
 */
export const ImpactSummary = memo(function ImpactSummary({ monthlyFootprint, annualFootprint, impact, breakdown }) {
  return (
    <section className="panel summary" aria-labelledby="impact-summary-title">
      <div className="panel__header">
        <h2 id="impact-summary-title">Your footprint</h2>
        <p>Monthly, annual, and category-level emissions are shown below.</p>
      </div>

      <div className="summary__metrics">
        <MetricCard label="Monthly carbon footprint" value={`${monthlyFootprint.toFixed(1)} kg CO₂`} tone="warning" />
        <MetricCard label="Annual carbon footprint" value={`${annualFootprint.toFixed(1)} kg CO₂`} tone="default" />
        <MetricCard label="Environmental impact" value={impact} tone="positive" />
      </div>

      <div className="breakdown" aria-label="Emissions breakdown">
        {breakdown.map((item) => (
          <div className="breakdown__item" key={item.label}>
            <span>{item.label}</span>
            <strong>{formatNumber(item.value)} kg</strong>
          </div>
        ))}
      </div>
    </section>
  );
});
