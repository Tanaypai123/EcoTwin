import { Component } from 'react';

/**
 * Gracefully handles rendering errors without exposing implementation details.
 * Prevents the app shell from crashing while preserving a minimal recovery path.
 */
export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    console.error('EcoTwin AI rendering error:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="app app--error" role="alert">
          <section className="panel">
            <h1>Something went wrong</h1>
            <p>EcoTwin AI hit an unexpected rendering issue. Please refresh the page or reset the form.</p>
          </section>
        </main>
      );
    }

    return this.props.children;
  }
}
