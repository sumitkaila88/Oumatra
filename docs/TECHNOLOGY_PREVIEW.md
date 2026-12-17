# Technology subscriptions preview

Use the Vercel Preview deployment for the exact commit on `feature/technology-as-a-subscription`. Confirm that its environment says Preview. The homepage links to `/technology-subscriptions`. The concept route has a noindex directive and preview builds request no indexing across all routes. These directives do not restrict access.

## Sharing with reviewers

Open the deployment URL in a signed-out browser first. If Vercel requires authentication, an authorised project member can open that individual deployment, select **Share**, choose **Anyone with the link** if available and copy the generated link. Test it signed out. Keep the full link private to reviewers. Anyone who receives it may be able to access the entire deployment. Revoke it after review by choosing **Only people with access**. If unavailable, keep the protection in place. Do not change project-wide protection or use an automation bypass secret.

[Deployment-specific sharing guide](https://vercel.com/docs/deployment-protection/methods-to-bypass-deployment-protection/sharable-links)

## Validation

Ask reviewers to compare monthly and annual pricing, load an industry example and change the tier. Check whether they understand ongoing allowances, quote-only work and cancellation risks. The optional feedback form downloads a local text file. Reviewers decide whether to attach it to an email to founders@oumatra.com. There is no server submission, persistence, payment or account creation.

The 10% discount applies to the website only. Standard booking support is included with Growth. Other booking work and bespoke development require a quote. The business dashboard assumes distinct CRM and workflow functionality beyond website analytics. Validate add-on overlap, delivery margins, credit allowances, third-party costs, data handling, ownership, code buyout, migration and exit terms before offering plans.

Run npm run lint, npx tsc --noEmit, npm run build and, with Node 22.18 or newer, node --test scripts/subscription-estimates.test.mjs.
