import { ErrorBoundary } from './components/ErrorBoundary.jsx';
import { HomePage } from './pages/HomePage.jsx';

/**
 * Root application component.
 * Wraps the main page in the error boundary so rendering failures remain contained.
 * @returns {import('react').JSX.Element}
 */
export function App() {
  return (
    <ErrorBoundary>
      <HomePage />
    </ErrorBoundary>
  );
}
