# Accessibility Decisions

EcoTwin AI is built to be usable with keyboard, screen reader, and high-contrast workflows.

## Key Decisions

- Semantic landmarks are used for page structure.
- Every form field has a visible label and an `aria-label`.
- Validation feedback is announced through `role="alert"`.
- Focus-visible styles are defined for keyboard users.
- The layout maintains strong text/background contrast.
- Buttons and form controls remain large enough for touch and keyboard use.

## Form Behavior

- Inputs are grouped and described with helper text.
- Invalid fields expose `aria-invalid` and `aria-describedby`.
- The reset action is keyboard reachable and does not require mouse interaction.

## Screen Reader Support

- Headings provide a predictable outline.
- Section landmarks describe the major dashboard regions.
- Status and comparison information is presented as plain text, not visual-only cues.

## Verification Goals

- No information is communicated by color alone.
- No required interaction depends on drag-and-drop.
- All key content is available without animation or hover.
