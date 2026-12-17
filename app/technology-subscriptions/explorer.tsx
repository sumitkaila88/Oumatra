"use client";

import { useState, type ReactNode } from "react";
import { Feedback } from "./feedback";
import {
  annualPrice,
  capabilities,
  common,
  estimate,
  examples,
  money,
  options,
  plans,
  tiers,
  type Capability,
  type Tier,
} from "./model";

const journey = [
  [
    "Month 1",
    "Launch a professional website",
    "A fictional studio publishes its services, prices and contact details.",
    "Website",
  ],
  [
    "Month 3",
    "Open online bookings",
    "Customers choose a time directly on the existing service pages.",
    "Appointments",
  ],
  [
    "Month 6",
    "Bring customers into one dashboard",
    "The team uses the booking records to organise follow-ups and see repeat visits.",
    "Customer dashboard",
  ],
  [
    "Month 9",
    "Launch a branded mobile app",
    "Returning customers use the same booking system to reschedule from their phones.",
    "Mobile app",
  ],
  [
    "Month 12",
    "Add an AI customer assistant",
    "An assistant uses the studio’s service information to answer routine questions and direct people to booking.",
    "AI assistant",
  ],
];

function Journey() {
  const [step, setStep] = useState(0);
  return (
    <section className="dark">
      <div className="wrap">
        <p className="kicker">An illustrative first year</p>
        <h2>Technology that grows with you</h2>
        <p>Keep the same team and build on what already works. Select a month to follow one business.</p>
        <div className="timeline">
          {journey.map(([month], i) => (
            <button key={month} aria-pressed={step === i} onClick={() => setStep(i)}>
              {month}
            </button>
          ))}
        </div>
        <div className="pair stage" aria-live="polite">
          <div>
            <h3>{journey[step][1]}</h3>
            <p>{journey[step][2]}</p>
          </div>
          <ul>
            {journey.slice(0, step + 1).map((row) => (
              <li key={row[3]}>{row[3]}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Explorer({ children }: { children: ReactNode }) {
  const [draft, setDraft] = useState({ business: "", plan: "" });
  const [requirements, setRequirements] = useState("");
  const [annual, setAnnual] = useState(false);
  const [tier, setTier] = useState<Tier>("Business");
  const [selected, setSelected] = useState<Capability[]>([]);
  const [business, setBusiness] = useState("");
  const [industry, setIndustry] = useState(0);
  const example = examples[industry];
  const { monthly, annual: year, quotes, included } = estimate(tier, selected);
  const plan = plans[tier];
  const summary = [business, tier + " website", ...selected.map((key) => options[key].name)]
    .filter(Boolean)
    .join(" · ");
  function toggle(key: Capability) {
    setSelected(selected.includes(key) ? selected.filter((item) => item !== key) : [...selected, key]);
  }
  function loadExample() {
    setBusiness(example.industry);
    setTier(example.tier);
    setSelected(example.extras);
  }

  return (
    <>
      <section className="tint" id="plans">
        <div className="wrap">
          <p className="kicker">Website subscription plans</p>
          <h2>Choose your starting point</h2>
          <div className="switch" role="group" aria-label="Website billing period">
            <button aria-pressed={!annual} onClick={() => setAnnual(false)}>
              Monthly
            </button>
            <button aria-pressed={annual} onClick={() => setAnnual(true)}>
              Annual · 10% off
            </button>
          </div>
          <p>Proposed annual discount of 10% on website plans only.</p>
          <div className="cards" aria-live="polite">
            {tiers.map((name) => {
              const { price, pages, changes } = plans[name];
              return (
                <article className={name === "Business" ? "featured" : ""} key={name}>
                  <h3>{name}</h3>
                  <div>
                    <b>{money(annual ? annualPrice(name) : price)}</b> /{annual ? "year" : "month"}
                  </div>
                  <ul>
                    <li>{pages} website pages</li>
                    <li>
                      {changes} minor {changes === 1 ? "change" : "changes"} per month
                    </li>
                    {common.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                    {name !== "Starter" && (
                      <>
                        <li>Content management</li>
                        <li>Analytics dashboard</li>
                      </>
                    )}
                    {name === "Growth" && <li>Booking integrations supported</li>}
                  </ul>
                  <a className="cta" href="#builder" onClick={() => setTier(name)}>
                    Build with {name} →
                  </a>
                </article>
              );
            })}
          </div>
          <p>
            Domain registration, premium integrations, exceptional usage and third-party fees may cost extra.
          </p>
        </div>
      </section>

      <section className="wrap" id="builder" tabIndex={-1}>
        <p className="kicker">Interactive estimate</p>
        <h2>Build your subscription</h2>
        <div className="pair builder">
          <div>
            <div className="running-total">
              <span>Estimate</span>
              <strong>
                {money(monthly)}/month{quotes.length ? " + quote" : ""}
              </strong>
            </div>
            <label>
              Type of business
              <select value={business} onChange={(e) => setBusiness(e.target.value)}>
                <option value="">Choose a business type</option>
                {examples.map((item) => (
                  <option key={item.industry}>{item.industry}</option>
                ))}
                <option>Other</option>
              </select>
            </label>
            <fieldset>
              <legend>Website tier</legend>
              <div className="switch">
                {tiers.map((name) => (
                  <button key={name} aria-pressed={tier === name} onClick={() => setTier(name)}>
                    {name}
                  </button>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend>Additional capabilities</legend>
              {capabilities.map((key) => {
                const { name, price } = options[key];
                const supported = key === "booking" && tier === "Growth";
                return (
                  <label className="choice" key={key}>
                    <input type="checkbox" checked={selected.includes(key)} onChange={() => toggle(key)} />
                    <span>{name}</span>
                    <small>
                      {supported ? "Support included" : price ? "+" + money(price) + "/mo" : "Custom quote"}
                    </small>
                  </label>
                );
              })}
            </fieldset>
            {selected.includes("custom") && (
              <label>
                What else would you like to build?
                <textarea rows={3} value={requirements} onChange={(e) => setRequirements(e.target.value)} />
              </label>
            )}
            <p>
              The business dashboard adds CRM and workflows beyond website analytics. Growth supports standard
              booking. Bespoke setup and provider fees need a quote.
            </p>
          </div>
          <aside>
            <p className="kicker">Your estimate</p>
            <div aria-live="polite" aria-atomic="true">
              <b>{money(monthly)}</b> /month
              <p>{money(year)} with annual website billing</p>
              <p>{summary}</p>
              <p>Custom quote outside this estimate — {quotes.join(", ") || "None selected"}</p>
            </div>
            <hr />
            <h3>Included with {tier}</h3>
            <p>
              {plan.pages} pages · {plan.changes} minor {plan.changes === 1 ? "change" : "changes"} per month
            </p>
            <p>{included.join(" · ")}</p>
            <small>
              Illustrative only. Add-ons use starting prices for separate capabilities. Annual total discounts
              only the website by 10%. Final scope, overlaps and fees need review.
            </small>
            <a
              className="cta"
              href="#feedback"
              onClick={() => {
                setDraft({
                  business,
                  plan: [
                    summary,
                    money(monthly) + "/month",
                    quotes.length ? "Quote needed for " + quotes.join(", ") : "",
                    selected.includes("custom") ? requirements : "",
                  ]
                    .filter(Boolean)
                    .join("\n"),
                });
              }}
            >
              I&apos;m Interested in This Plan
            </a>
            <small>Opens a feedback draft. No registration or payment.</small>
          </aside>
        </div>
      </section>
      <Journey />
      <section className="wrap" id="industries">
        <p className="kicker">Fictional business examples</p>
        <h2>Built for your industry</h2>
        <div className="pair industries">
          <div>
            {examples.map((item, i) => (
              <button key={item.name} aria-pressed={industry === i} onClick={() => setIndustry(i)}>
                {item.industry}
                <span aria-hidden="true">→</span>
              </button>
            ))}
          </div>
          <article aria-live="polite">
            <p className="kicker">Example configuration</p>
            <h3>{example.name}</h3>
            <p>{example.idea}</p>
            <p>
              {[example.tier + " website", ...example.extras.map((key) => options[key].name)].join(" · ")}
            </p>
            <strong>
              {money(estimate(example.tier, example.extras).monthly)}/month
              {example.extras.includes("custom") ? " + custom quote" : ""}
            </strong>
            <a href="#builder" className="cta" onClick={loadExample}>
              Load example in builder ↑
            </a>
          </article>
        </div>
      </section>
      {children}
      <Feedback draft={draft} />
    </>
  );
}
