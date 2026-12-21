# SRIJN preview

SRIJN is OUMATRA’s subscription-based technology development service. The name comes from Sanskrit सृजन, meaning creation.

Use the Vercel Preview for the feature/technology-as-a-subscription branch. Confirm the environment is Preview, then check the homepage, /srijn, the pricing anchor and /contact while signed out. The service page is informational. No account, submission, automated quote or checkout is available. Earlier brief and guide URLs redirect to /srijn.

Run npm run lint, npm run build, npx tsc --noEmit and node --test scripts/subscription-estimates.test.mjs with Node 22.18 or newer. Check that the preview returns noindex headers and that the existing products, contact and legal pages remain reachable.
