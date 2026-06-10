import { FutureComparison } from '../components/FutureComparison.jsx';
import { ImpactSummary } from '../components/ImpactSummary.jsx';
import { InputForm } from '../components/InputForm.jsx';
import { RecommendationList } from '../components/RecommendationList.jsx';
import { useCarbonTwin } from '../hooks/useCarbonTwin.js';

/**
 * Home page for the EcoTwin AI experience.
 * Composes the form, footprint summary, future comparison, and recommendation panels from the carbon twin hook state.
 * @returns {import('react').JSX.Element}
 */
export function HomePage() {
  const { input, errors, carbonResult, recommendations, projections, updateField, resetInput } = useCarbonTwin();

  return (
    <main className="app">
      <header className="hero">
        <div className="hero__content">
          <p className="hero__eyebrow">EcoTwin AI</p>
          <h1>Carbon footprint awareness platform for personalized climate action.</h1>
          <p className="hero__lede">
            Understand your current lifestyle, preview a greener future, and focus on the actions that produce the highest carbon savings.
          </p>
        </div>

        <div className="hero__badge" aria-label="Privacy promise">
          <strong>Local-first</strong>
          <span>No backend. No account. No data leaves your browser.</span>
        </div>
      </header>

      <section className="dashboard" aria-label="Carbon intelligence dashboard">
        <InputForm input={input} errors={errors} onChange={updateField} onReset={resetInput} />
        <ImpactSummary {...carbonResult} />
        <FutureComparison {...projections} />
        <RecommendationList recommendations={recommendations} />
      </section>
    </main>
  );
}
