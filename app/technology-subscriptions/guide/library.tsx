"use client";
import { useState } from "react";
import Link from "next/link";
import { common, policy, root, plans, money, kits, terms } from "../model";

const docs = [
  [
    "overview",
    "Service overview",
    "An original design for your business sits on reusable engineering components. Choose a managed website subscription, optional one-time launch work and individually assessed software.",
    "The founder would review the brief, confirm scope and send a written proposal before design approval or activation. This preview takes no orders.",
    "scope",
  ],
  [
    "billing",
    "Pricing and billing policy",
    `The annual website rate starts at ${money(plans[0].price * 12)} before GST, paid upfront. Shorter prepaid cycles add ${terms
      .slice(0, 3)
      .map((t) => t.premium + "% " + t.name.toLowerCase())
      .join(", ")} to the website rate.`,
    `The proposed ${policy.discount}% founding discount covers only the first annual website term for the first ${policy.cohort} paying customers. Add-ons, kits, integrations and provider charges are separate. Taxes are estimates until reviewed.`,
    "renewal",
  ],
  [
    "terms",
    "Subscription terms",
    "A proposed subscription covers the approved deliverables, usage limits and maintenance period in a personalised statement of work. A calculator result cannot activate service.",
    "We would confirm access, acceptance tests, payment timing and the applicable document versions in writing. Liability, suspension, disputes and governing terms need legal review.",
    "cancel",
  ],
  [
    "renewal",
    "Annual commitment and renewal",
    "Annual billing means a 12-month commitment paid in advance. Monthly equivalents help comparison and do not imply instalments.",
    "We propose a written renewal reminder with the regular rate, taxes and any changes at least 30 days before annual expiry. Renewal would need confirmation. Notice periods are under review.",
    "billing",
  ],
  [
    "cancel",
    "Cancellation and refunds",
    "A proposed cancellation request would identify the service and desired end date. We would acknowledge the request, confirm any pending work and prepare an exit plan.",
    "Early termination, prepaid balances, refunds for incomplete work and non-recoverable provider fees need review. Do not assume a refund or forfeiture. Confirm export timing before hosting ends.",
    "exit",
  ],
  [
    "scope",
    "Inclusions and exclusions",
    common + ". Limits are set per plan and recorded before approval.",
    "Photography, original copy, premium software, migrations and business integrations require explicit scope. We would distinguish defects in accepted work from new requirements.",
    "design",
  ],
  [
    "design",
    "Design and revisions",
    "Each site starts from an original direction based on your audience, content and goals. A round means one consolidated set of comments on the agreed concept.",
    plans.map((p) => p.name + " — " + p.rounds + " round(s)").join(". ") +
      ". A major shift after approval requires fresh scope and written pricing. Correcting a delivery defect would not consume a design round.",
    "changes",
  ],
  [
    "changes",
    "Development credits and changes",
    "We currently model time for minor edits. One possible future credit system would count a text update as one credit, a new section as two and an extra page as five.",
    "Credits have no assigned cash value or active balance. We would estimate impact and await approval before extra work. Unused monthly time would expire. Larger requests need separate assessment.",
    "support",
  ],
  [
    "usage",
    "Hosting and fair usage",
    plans
      .map(
        (p) =>
          p.name + " — " + p.visits.toLocaleString("en-IN") + " monthly visits and " + p.gb + " GB storage",
      )
      .join(". ") + ". Counts are proposed planning thresholds.",
    "We would review sustained excess traffic with you and propose optimisation or extra capacity before charging. Measurement rules, retention, backups and emergency limits need agreement.",
    "support",
  ],
  [
    "support",
    "Support and proposed SLA",
    "Email support is proposed Monday to Friday, 10 am to 6 pm IST excluding holidays. We aim to acknowledge routine requests within two business days and outages within four working hours.",
    "These are response targets only. Resolution depends on severity and providers. No uptime guarantee, round-the-clock support or service credits are approved. Include a reproducible example without passwords.",
    "changes",
  ],
  [
    "domain",
    "Domain ownership",
    "Your business would remain the registrant. You can connect your own domain or delegate administration while retaining recovery access.",
    "The registrar bills for registration and renewals. We would document renewal responsibility, nameserver changes and how to remove delegated access on exit.",
    "exit",
  ],
  [
    "ip",
    "Source code and intellectual property",
    "We propose separating your supplied materials, commissioned designs, reusable code and third-party licences in the written agreement. Subscription access alone would not assign source code.",
    "Buyout eligibility, valuation, permitted reuse and handover of custom work need agreement. Shared frameworks and non-transferable licences may be excluded.",
    "loyalty",
  ],
  [
    "data",
    "Data ownership and portability",
    "You would retain ownership of business records you supply. Ask for a list of exportable records, media formats and vendor limitations before activation.",
    "We propose an authorised export of structured records and original media where supported. Confirm the recipient, export scope, delivery method, retention and deletion schedule in writing.",
    "privacy",
  ],
  [
    "exit",
    "Migration and exit",
    "Before closing, inventory domains, content, data, licences and access. Agree on exports, any migration work, fees and a cutover date.",
    "Confirm the replacement service works before switching DNS. Revoke delegated access after handover. A data export does not automatically include the codebase or hosted software.",
    "ip",
  ],
  [
    "loyalty",
    "Loyalty and subscription maturity",
    "At annual review, compare actual usage with your plan. A stable site might move to a smaller maintenance allowance, while an expanding service could add capacity.",
    "We are considering loyalty credits and optional purchase of eligible custom code. No automatic ownership transfer, vested credits or guaranteed future discount is offered.",
    "renewal",
  ],
  [
    "kit",
    "Business Launch Kit scope",
    kits
      .slice(1)
      .map((k) => k.name + " from " + money(k.fee))
      .join(". ") +
      ". Creation fees are separate from recurring service. Confirm format, quantities, reference material and revisions first.",
    "Assistance with domains, listings or mailbox setup cannot guarantee third-party approval. Registrar charges, subscriptions and licensed media are separate. Agree usage rights before publication.",
    "providers",
  ],
  [
    "privacy",
    "Privacy notice",
    "Use fictional information only. The brief and feedback tools process answers in the current page and export files only on request. They do not submit answers to OUMATRA. Close the page to leave the exercise and delete unwanted downloads.",
    "Hosting providers may process ordinary request information. Before collecting real submissions we must review purposes, lawful basis, consent, processors, retention, access controls, rights requests and contact channels. This draft covers the concept exercise only.",
    "data",
  ],
  [
    "use",
    "Acceptable use",
    "The proposed service excludes deceptive impersonation, abusive messaging, harmful code, unauthorised data access and material you lack permission to publish.",
    "We would investigate reports, request corrections and document any urgent restrictions. Notice, appeal, suspension and reinstatement procedures require legal review.",
    "terms",
  ],
  [
    "providers",
    "Third-party services and payment responsibilities",
    "Customers would hold their own merchant and messaging accounts, complete provider onboarding and approve provider terms. We would integrate the agreed connector and test the agreed flows.",
    "Provider pricing, settlement, disputes, refunds, verification and availability depend on the provider. Do not send card details, credentials or keys in the brief. This preview processes no transactions.",
    "billing",
  ],
  [
    "faq",
    "Frequently asked questions",
    "Can I subscribe today? No. Can I keep my domain? Yes, under the proposal. Can I publish changes? Choose CMS for direct editing. Does AI build the whole site? Engineers would direct design, development and testing.",
    "Can I add an app later? Yes, subject to feasibility and separate pricing. Does cancelling transfer the code? No automatic transfer is proposed. Can buying outright cost less? Yes, compare cumulative fees and ongoing care.",
    "overview",
  ],
];
export default function Library() {
  const [query, set] = useState("");
  const matches = docs.filter((row) =>
    row.slice(1, 4).join(" ").toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <section className="wrap">
      <p className="kicker">Customer documentation · Version 2.0</p>
      <h1>Service guide</h1>
      <p>
        All documents are drafts for founder review. Contractual and privacy terms require professional legal
        review. No commercial agreement is created.
      </p>
      <div className="library">
        <nav aria-label="Document contents">
          <label>
            Search the guide
            <input
              type="search"
              value={query}
              onChange={(e) => set(e.target.value)}
              placeholder="Try renewal or domain"
            />
          </label>
          <p role="status">
            {matches.length} of {docs.length} documents
          </p>
          {matches.map(([id, title]) => (
            <a key={id} href={"#" + id}>
              {title}
            </a>
          ))}
          {!matches.length && (
            <button className="reset" onClick={() => set("")}>
              Clear search
            </button>
          )}
        </nav>
        <div>
          {docs.map(([id, title, a, b, related]) => (
            <article key={id} id={id} tabIndex={-1}>
              <p className="kicker">Draft · v2.0 · Legal review required</p>
              <h2 className="minor">{title}</h2>
              <p>{a}</p>
              <p>{b}</p>
              <div className="actions">
                <a href={"#" + related}>{docs.find((row) => row[0] === related)?.[1]} →</a>
                <a href="#main-content">Contents ↑</a>
              </div>
            </article>
          ))}
          <Link className="cta" href={root + "#builder"}>
            Return to pricing
          </Link>
        </div>
      </div>
    </section>
  );
}
