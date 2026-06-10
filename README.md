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
# EcoTwin
