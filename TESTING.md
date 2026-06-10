# Testing Methodology

EcoTwin AI uses deterministic unit tests for the core calculation, validation, recommendation, and projection layers.

## Strategy

- Test pure service functions first because they are fast and stable.
- Cover valid inputs, invalid inputs, empty values, negative values, and extreme values.
- Verify calculation accuracy with predictable sample data.
- Include a small accessibility-oriented render test to confirm labeled form controls are present.

## Test Files

- `src/tests/carbonCalculator.test.js`
- `src/tests/validation.test.js`
- `src/tests/recommendationEngine.test.js`
- `src/tests/futureProjection.test.js`
- `src/tests/edgeCases.test.js`

## Commands

```bash
npm test
npm run test:coverage
```

## Notes

- Tests run in `jsdom`.
- The suite avoids network calls and external services.
- The application is designed so that the same formulas are used across UI and tests.
