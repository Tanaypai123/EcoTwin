# EcoTwin AI – Carbon Footprint Awareness Platform

EcoTwin AI helps individuals understand, track, predict, and reduce their carbon footprint through personalized local-first insights.

## Problem Statement

Most sustainability tools either overwhelm users with raw emissions data or stop at generic advice. EcoTwin AI closes that gap by turning daily lifestyle inputs into simple, actionable future projections.

## Solution Overview

The application models two versions of a user’s future:

- Current Lifestyle Future
- Sustainable Lifestyle Future

It calculates monthly and annual carbon footprint, identifies the highest-impact behaviors, and estimates the savings from following personalized recommendations.

## Features

- Local-only data storage with no backend dependency
- Validated lifestyle input collection
- Monthly and annual carbon footprint calculations
- Side-by-side future projections
- Personalized sustainability recommendations
- CO₂ saved, trees equivalent, energy savings, and cost savings
- Accessible semantic form controls and feedback
- Deterministic, testable service layer

## Architecture

```mermaid
flowchart TD
  A[User Input] --> B[Validation Layer]
  B --> C[Carbon Calculator]
  B --> D[Recommendation Engine]
  D --> E[Future Projection]
  C --> F[Summary UI]
  E --> G[Comparison UI]
  D --> H[Recommendation UI]
  B --> I[Local Storage]
```

```mermaid
flowchart LR
  UI[React Components] --> Hooks[useCarbonTwin]
  Hooks --> Services[Pure Services]
  Services --> Constants[Emission Factors]
  Hooks --> Storage[Browser Local Storage]
```

## Security

See [SECURITY.md](SECURITY.md).

## Accessibility

See [ACCESSIBILITY.md](ACCESSIBILITY.md).

## Testing

See [TESTING.md](TESTING.md).

## Installation

```bash
npm install
npm run dev
```

## Usage

1. Enter your daily transportation, energy, food, water, shopping, and waste habits.
2. Review the carbon footprint summary.
3. Compare the current future against the sustainable future.
4. Follow the recommendations to reduce the projected annual footprint.

## Folder Structure

```text
src/
├── components/
├── pages/
├── services/
├── utils/
├── constants/
├── hooks/
├── tests/
├── data/
├── assets/
└── styles/
```

## Future Enhancements

- Add richer household modeling for shared appliances and occupancy patterns
- Support more granular travel modes and emission factors by region
- Add exports for a downloadable sustainability report
- Add trend tracking across multiple sessions while keeping data local

## Architecture Overview

- UI: React components under `src/components/` (memoized where appropriate).
- Logic: Pure services under `src/services/` (deterministic, testable functions).
- Hooks: `src/hooks/useCarbonTwin.js` orchestrates validation, storage, and derived state.
- State: Local React state + `localStorage` (privacy-first, no backend).

## Project Structure

See the top-level `src/` layout for components, pages, services, utils, and tests.

## Performance Optimizations

- Stable hooks: `useCarbonTwin` returns memoized results and stable callbacks.
- Memoized presentational components to reduce re-renders.
- Avoided inline handler creation in lists to enable component memoization.
- Reused computed results for projections where possible.

## Code Quality Decisions

- Small, focused components with clear `onChange(name, value)` contract for forms.
- JSDoc on service functions for maintainability and test clarity.
- Deterministic pure functions in `src/services/` to facilitate easy unit testing.

## Security Notes

See SECURITY.md for the privacy-first design and defensive coding practices.

## Accessibility Notes

See ACCESSIBILITY.md for accessibility decisions and verification points.

## Testing Strategy

Unit tests cover all service functions and validation logic. Render tests verify the accessible form controls and primary UI elements.

## Maintainability Notes

- The app separates presentation, orchestration, and pure business logic.
- Shared constants keep the calculation model consistent and easy to update.
- Stable handlers and memoized components keep the code path predictable for future refactors.
# EcoTwins
