# CODE_QUALITY.md

This file summarizes the code quality refactors made to EcoTwin AI and why they improve maintainability.

1. Smaller focused components
   - Extracted and ensured `CarbonFormField` is a focused, reusable field component.
   - `InputForm` delegates rendering to `CarbonFormField` and manages stable handlers.
   - Benefit: easier to reason about and test each UI unit.

2. Stable contracts and clear handlers
   - Standardized the `onChange(name, value)` handler contract across form fields.
   - Benefit: consistent API for form wiring and less accidental complexity.

3. Improved naming and consistent files
   - Clear, consistent names like `carbonResult`, `recommendations`, `projectFutures`.
   - Benefit: reduces cognitive load when navigating service functions.

4. Removed dead or duplicated code
   - Removed inline handler duplication and redundant calculations.
   - Centralized common utilities and factors in `src/constants` and `src/utils`.

5. Documentation and JSDoc
   - Preserved concise JSDoc on key functions (calculators, projections, validators) to clarify intent and types.
   - Added `PERFORMANCE.md` and `CODE_QUALITY.md` to document these changes.

6. Testing preserved
   - No changes to core calculation logic or test assertions.
   - Tests continue to validate behavior and edge cases.

7. File organization
   - Kept the existing `src/` structure and improved component modularity without moving files to avoid test or path breakage.

Developer guidance
- Keep pure functions in `src/services/` and UI in `src/components/`.
- Prefer immutability and single-responsibility functions.
- Use JSDoc for exported functions in `services` for clearer testability and maintainability.
