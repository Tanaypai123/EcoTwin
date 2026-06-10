/**
 * Displays personalized sustainability recommendations.
 * Renders a prioritized list of actionable suggestions derived from the validated lifestyle profile.
 * @param {{ recommendations: Array<{ id: string, title: string, description: string, savingsRate: number }> }} props
 * @returns {import('react').JSX.Element}
 */
import React, { memo } from 'react';

export const RecommendationList = memo(function RecommendationList({ recommendations }) {
  return (
    <section className="panel" aria-labelledby="recommendations-title">
      <div className="panel__header">
        <h2 id="recommendations-title">Personalized recommendations</h2>
        <p>These suggestions are based on your highest-emission behaviors and are designed for practical change.</p>
      </div>

      <ul className="recommendations" role="list">
        {recommendations.length === 0 ? (
          <li className="recommendations__empty">Your current profile is already relatively efficient. Keep your habits consistent.</li>
        ) : recommendations.map((recommendation) => (
          <li className="recommendations__item" key={recommendation.id}>
            <strong>{recommendation.title}</strong>
            <p>{recommendation.description}</p>
            <span>Estimated reduction potential: {Math.round(recommendation.savingsRate * 100)}%</span>
          </li>
        ))}
      </ul>
    </section>
  );
});
