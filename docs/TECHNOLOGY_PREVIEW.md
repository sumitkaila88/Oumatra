# SRIJN preview

Use the Vercel Preview deployment for the exact commit on `feature/technology-as-a-subscription`. Confirm that its environment says Preview. The homepage links to `/srijn`. The concept route has a noindex directive and preview builds request no indexing across all routes. These directives do not restrict access.

## Sharing with reviewers

Open the deployment URL in a signed-out browser first. If Vercel requires authentication, an authorised project member can open that individual deployment, select **Share**, choose **Anyone with the link** if available and copy the generated link. Test it signed out. Keep the full link private to reviewers. Anyone who receives it may be able to access the entire deployment. Revoke it after review by choosing **Only people with access**. If unavailable, keep the protection in place. Do not change project-wide protection or use an automation bypass secret.

[Deployment-specific sharing guide](https://vercel.com/docs/deployment-protection/methods-to-bypass-deployment-protection/sharable-links)

## SRIJN walkthrough

Use fictional data throughout. Compare the four prepaid periods, regular and founding scenarios, then change commerce and verify website compatibility. Add a kit and compare the first payment with renewal. Try an industry example and identify which work still needs manual review.

Follow the calculator link to /srijn/rfp. Review and edit an answer, confirm local export and inspect the JSON draft. The snapshot is separate from edits to the brief. No answers are submitted. The customer documentation centre at /srijn/guide contains twenty searchable drafts. Reviewers can download a feedback text file locally.

SRIJN is OUMATRA’s service for subscription-based technology development. The name comes from Sanskrit सृजन (creation). The primary navigation uses the service name in lib/site.ts. Proposed rates and estimate logic live in app/srijn/model.ts. The introductory rate applies to the annual website base in year one only. Shorter cycles use separate rates. The tax estimate is illustrative. No contracts, payments, storage or customer intake are enabled.

Run npm run lint, npx tsc --noEmit, npm run build and, with Node 22.18 or newer, node --test scripts/subscription-estimates.test.mjs.
