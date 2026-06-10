# PERFORMANCE.md

This document lists the efficiency improvements applied to EcoTwin AI and the rationale behind each change.

1. Stabilized hook APIs
   - `useCarbonTwin` now memoizes derived values using `useMemo` and exposes stable callbacks (`updateField`, `resetInput`) using `useCallback`.
   - The hook returns a memoized object via `useMemo` to ensure consumers receive stable references and avoid unnecessary re-renders.
   - Benefit: prevents excessive renders in components that consume the hook, reducing render churn.

2. Memoized presentational components
   - Wrapped `CarbonFormField`, `InputForm`, `MetricCard`, `FutureComparison`, `RecommendationList`, and `ImpactSummary` with `React.memo`.
   - Benefit: components only re-render when their props change (shallow), reducing repeated DOM updates.

3. Removed inline handlers in lists
   - `InputForm` no longer creates an inline lambda for each field on every render. It uses a single `handleChange` (`useCallback`) passed to each `CarbonFormField` that calls `onChange(name, value)`.
   - `CarbonFormField` accepts a stable `onChange(name, value)` signature and internally uses a `useCallback` handler to forward events.
   - Benefit: avoids creating new function identities each render which would defeat memoization.

4. Avoided unnecessary state updates
   - `updateField` now checks for value equality and returns the current state if unchanged.
   - Benefit: avoids triggering React rerenders when a user inputs the same value repeatedly.

5. Reuse of computation results
   - Projections now accept precomputed `carbonResult` and `recommendationList` to avoid re-running the same calculations when callers already have results.
   - Benefit: reduces duplicate CPU work in projection calculations.

6. Bundle and dependency cleanup
   - Removed no-op imports and upgraded the toolchain to reduce transitive vulnerabilities; this also eliminated unused packages.
   - Benefit: smaller, more secure dev dependencies and slightly reduced bundle size.

Guidelines for future work
- When adding new components, prefer `React.memo` for pure presentational components.
- Keep handlers stable using `useCallback` and avoid creating new props or objects inline.
- Use `useMemo` for expensive calculations and ensure dependency arrays are correct.
