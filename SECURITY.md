# Security Practices

EcoTwin AI is designed as a privacy-first, local-only application.

## Data Handling

- All user inputs remain in the browser.
- No backend calls are required for core functionality.
- No secrets, API keys, or tokens are embedded in the codebase.
- Local storage is used only for convenience and contains sanitized profile data.

## Defensive Design

- Inputs are validated and clamped before calculations.
- Calculation logic is pure and deterministic.
- Rendering errors are contained with a React error boundary.
- The application avoids `eval()`, `innerHTML`, and `dangerouslySetInnerHTML`.

## Threat Considerations

- Malformed local storage data is ignored safely.
- Untrusted numeric input is normalized before use.
- UI output only uses React text nodes and props, reducing injection risk.
- The app does not transmit personal data, so network exfiltration risk is minimized.

## Privacy Protections

- No account creation.
- No analytics SDKs.
- No third-party data processors required for normal usage.
- Users can reset their stored profile at any time.
