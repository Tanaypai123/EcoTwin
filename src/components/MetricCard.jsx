/**
 * Displays a single metric in a consistent visual container.
 * @param {{ label: string, value: string, detail?: string, tone?: 'default' | 'positive' | 'warning' }} props
 * @returns {import('react').JSX.Element}
 */
import React, { memo } from 'react';

export const MetricCard = memo(function MetricCard({ label, value, detail = '', tone = 'default' }) {
  return (
    <article className={`metric-card metric-card--${tone}`}>
      <p className="metric-card__label">{label}</p>
      <strong className="metric-card__value">{value}</strong>
      {detail ? <p className="metric-card__detail">{detail}</p> : null}
    </article>
  );
});
