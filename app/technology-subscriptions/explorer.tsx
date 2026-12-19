"use client";
import { useContext, useState } from "react";
import Link from "next/link";
import { base, estimate, kitItems, kits, money, plans, policy, root, terms } from "./model";
import { SelectionContext } from "./selection";
import { catalogue } from "./catalogue";

function toggle(values: string[], value: string) {
  return values.includes(value) ? values.filter((v) => v !== value) : [...values, value];
}
function Pick({
  label,
  values,
  value,
  onPick,
}: {
  label: string;
  values: string[];
  value: number;
  onPick: (n: number) => void;
}) {
  return (
    <label>
      {label}
      <select value={value} onChange={(e) => onPick(Number(e.target.value))}>
        {values.map((v, i) => (
          <option key={v} value={i}>
            {v}
          </option>
        ))}
      </select>
    </label>
  );
}
function Check({ label, checked, onChange }: { label: string; checked: boolean; onChange: () => void }) {
  return (
    <label className="choice">
      <input type="checkbox" checked={checked} onChange={onChange} />
      <span>{label}</span>
    </label>
  );
}
export function Explorer() {
  const { c, update } = useContext(SelectionContext);
  const e = estimate(c);
  return (
    <section className="wrap" id="builder">
      <p className="kicker">Proposed pricing · Calculator</p>
      <h2>Build your subscription</h2>
      <p>
        Choose how long to prepay. The shorter-term premium applies to the website alone. All options require
        a feasibility check.
      </p>
      <div className="pair builder">
        <div>
          <div className="running-total">
            Due with estimated GST <strong>{money(e.total)}</strong>
          </div>
          <fieldset>
            <legend>01 / Website and billing</legend>
            <Pick
              label="Website scope"
              value={c.tier}
              values={plans.map((p) => p.name + " · " + p.pages + (p.pages === 1 ? " page" : " pages"))}
              onPick={(tier) => update({ tier })}
            />
            <Pick
              label="Prepaid billing cycle"
              value={c.term}
              values={terms.map((t) => t.name + (t.premium ? " · +" + t.premium + "%" : " · base rate"))}
              onPick={(term) => update({ term })}
            />
            {c.term === 3 ? (
              <Check
                label={`Model the founding offer · ${policy.discount}% off the website in year one`}
                checked={c.founding}
                onChange={() => update({ founding: !c.founding })}
              />
            ) : (
              <small>Founding pricing requires annual prepayment. Changing the cycle clears the offer.</small>
            )}
            <small>
              Proposed for the first {policy.cohort} paying customers on annual website plans. Add-ons, setup,
              launch kits and supplier costs are excluded.
            </small>
          </fieldset>
          <fieldset>
            <legend>02 / Selling online</legend>
            <Pick
              label="Commerce"
              value={c.shop}
              values={[
                "None",
                "Catalogue · +" + money(policy.catalogue) + "/month",
                "Store with catalogue · +" + money(policy.store) + "/month",
              ]}
              onPick={(shop) => update({ shop })}
            />
            <small>
              Commerce selects CMS automatically. Switching to a static tier removes commerce and checkout.
            </small>
            {c.shop === 2 && (
              <Pick
                label="Payment integration"
                value={c.payment}
                values={[
                  "Manual payment",
                  "Hosted gateway · " + money(policy.gateway) + " once",
                  "Custom checkout · quote",
                ]}
                onPick={(payment) => update({ payment })}
              />
            )}
          </fieldset>
          <fieldset>
            <legend>03 / Design and care</legend>
            <Pick
              label="Design direction"
              value={Number(c.bespoke)}
              values={["Original, business-specific design", "Advanced art direction and animation · quote"]}
              onPick={(n) => update({ bespoke: !!n })}
            />
            <Pick
              label="Initial revision rounds"
              value={c.revision}
              values={[0, 1, 2, 3].map(
                (n) =>
                  n +
                  e.plan.rounds +
                  (n ? " total · +" + money(n * policy.extraRevision) + " once" : " included"),
              )}
              onPick={(revision) => update({ revision })}
            />
            <Pick
              label="Domain administration"
              value={Number(c.domain)}
              values={["I manage my domain", "OUMATRA manages it · +" + money(policy.domain) + "/month"]}
              onPick={(n) => update({ domain: !!n })}
            />
            <small>You retain domain ownership in either case.</small>
            <Check
              label={`Extra 10 GB and 20,000 visits/month · +${money(policy.capacity)}/month`}
              checked={c.capacity}
              onChange={() => update({ capacity: !c.capacity })}
            />
            <Check
              label={`Extra 60 minutes of development and support · +${money(policy.support)}/month`}
              checked={c.support}
              onChange={() => update({ support: !c.support })}
            />
          </fieldset>
          <fieldset>
            <legend>04 / Business Launch Kit</legend>
            <Pick
              label="One-time package"
              value={c.kit}
              values={kits.map((k, i) => k.name + (i ? " · " + money(k.fee) + (i === 3 ? "+" : "") : ""))}
              onPick={(kit) => update({ kit })}
            />
            {c.kit > 0 && (
              <>
                <small>
                  Choose deliverables within the package. The fee stays fixed until you remove the last item.
                  Choose “No kit” to remove the charge.
                </small>
                {kitItems.slice(0, e.kit.count).map((item) => (
                  <Check
                    key={item}
                    label={item}
                    checked={c.items.includes(item)}
                    onChange={() => update({ items: toggle(c.items, item) })}
                  />
                ))}
              </>
            )}
          </fieldset>
          <details>
            <summary>05 / Additional services requiring a quote</summary>
            {catalogue.slice(5).map(([name]) => (
              <Check
                key={name}
                label={name}
                checked={c.extras.includes(name)}
                onChange={() => update({ extras: toggle(c.extras, name) })}
              />
            ))}
          </details>
          <button type="button" className="reset" onClick={() => update(base)}>
            Reset selections
          </button>
        </div>
        <aside aria-label="Subscription estimate">
          <p className="kicker">Indicative only · {e.term.name} prepaid</p>
          <div aria-live="polite" aria-atomic="true">
            <b>{money(e.monthly)}</b> /month effective
            <p>
              {e.plan.name} · {e.term.months} {e.term.months === 1 ? "month" : "months"} prepaid, excluding
              GST
            </p>
            <dl>
              {e.recurring.map(([label, n]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{money(n)}/mo</dd>
                </div>
              ))}
              {e.savings > 0 && (
                <div>
                  <dt>First-year discount</dt>
                  <dd>−{money(e.savings)}</dd>
                </div>
              )}
              <div>
                <dt>Recurring for this cycle</dt>
                <dd>{money(e.subscription)}</dd>
              </div>
              {e.once.map(([label, n]) => (
                <div key={label}>
                  <dt>{label} · once</dt>
                  <dd>{money(n)}</dd>
                </div>
              ))}
              <div>
                <dt>One-time total</dt>
                <dd>{money(e.oneTime)}</dd>
              </div>
              <div>
                <dt>Upfront before GST</dt>
                <dd>{money(e.upfront)}</dd>
              </div>
              <div>
                <dt>Estimated GST at {policy.tax}%</dt>
                <dd>{money(e.tax)}</dd>
              </div>
              <div>
                <dt>Upfront incl. GST</dt>
                <dd data-total>{money(e.total)}</dd>
              </div>
            </dl>
            <p>
              Renewal every {e.term.months === 1 ? "month" : e.term.months + " months"} at today’s regular
              rates — {money(e.renewal)} before GST, {money(e.renewalTotal)} with estimated GST.
            </p>
          </div>
          <details>
            <summary>Scope and excluded costs</summary>
            <p>
              {e.plan.pages} {e.plan.pages === 1 ? "page" : "pages"}, {e.plan.rounds + c.revision} design{" "}
              {e.plan.rounds + c.revision === 1 ? "round" : "rounds"},{" "}
              {e.plan.visits + (c.capacity ? 20000 : 0)} visits/month, {e.plan.gb + (c.capacity ? 10 : 0)} GB
              and {e.plan.minutes + (c.support ? 60 : 0)} minutes/month.
            </p>
            <p>
              Third-party expenses outside totals —{" "}
              {e.thirdParty.join(", ") || "Any provider fees are paid separately"}.
            </p>
          </details>
          <p>Individual quotes excluded — {e.quotes.join(", ") || "None selected"}.</p>
          <small>
            GST is a modelling assumption on known charges. Final tax, scope and supplier costs need review.
            No payment is taken.
          </small>
          <Link className="cta" href={root + "/rfp"}>
            Prepare a project brief →
          </Link>
        </aside>
      </div>
    </section>
  );
}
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

export function Journey() {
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

const examples = [
  {
    industry: "Clinics and healthcare professionals",
    name: "Fernfield Clinic",
    idea: "List practitioners, offer appointment slots and manage follow-ups in one place.",
    tier: 2,
    extras: [catalogue[9][0], catalogue[7][0]],
  },
  {
    industry: "Hotels and resorts",
    name: "Cedar Cove Lodge",
    idea: "Show rooms, handle booking enquiries and answer questions about check-in.",
    tier: 2,
    extras: [catalogue[9][0], catalogue[11][0]],
  },
  {
    industry: "Restaurants and cafés",
    name: "Pepper & Pear",
    idea: "Publish a seasonal menu and accept takeaway orders online.",
    tier: 1,
    shop: 2,
    payment: 1,
    extras: [],
  },
  {
    industry: "Retail and home-based businesses",
    name: "Threadleaf Studio",
    idea: "Sell handmade goods through a catalogue with payments and order tracking.",
    tier: 0,
    shop: 2,
    payment: 1,
    extras: [],
  },
  {
    industry: "Real estate professionals",
    name: "Elm Lane Realty",
    idea: "Publish listings, book viewings and track enquiries across properties.",
    tier: 2,
    extras: [catalogue[9][0], catalogue[7][0]],
  },
  {
    industry: "Schools and coaching institutes",
    name: "Orbit Learning House",
    idea: "Share course details and give families a mobile app for class updates.",
    tier: 1,
    extras: [catalogue[6][0]],
  },
  {
    industry: "Consultants and freelancers",
    name: "Oakwell Advisory",
    idea: "Launch a portfolio with a services page and a way to get in touch.",
    tier: 0,
    extras: [],
  },
  {
    industry: "Startups and growing businesses",
    name: "Northline Works",
    idea: "Track leads and connect internal workflows to an existing operations system.",
    tier: 1,
    extras: [catalogue[7][0], catalogue[13][0]],
  },
];

export function Industries() {
  const { update } = useContext(SelectionContext);
  const [index, setIndex] = useState(0);
  const item = examples[index];
  const preset = {
    ...base,
    tier: item.shop ? 2 : item.tier,
    extras: item.extras,
    shop: item.shop ?? 0,
    payment: item.payment ?? 0,
  };
  const e = estimate(preset);
  return (
    <section className="wrap" id="industries">
      <p className="kicker">Fictional examples</p>
      <h2>Built for your industry</h2>
      <div className="pair industries">
        <div>
          {examples.map((ex, i) => (
            <button key={ex.name} onClick={() => setIndex(i)} aria-pressed={index === i}>
              {ex.industry} <span aria-hidden="true">→</span>
            </button>
          ))}
        </div>
        <article aria-live="polite">
          <h3>{item.name}</h3>
          <p>{item.idea}</p>
          <p>{e.recurring.map(([label]) => label).join(" · ")}</p>
          <strong>{money(e.subscription)} annually before GST</strong>
          {e.oneTime > 0 && <p>Gateway setup {money(e.oneTime)} once, plus provider fees.</p>}
          {e.quotes.length > 0 && <p>Further quote required for {e.quotes.join(", ")}.</p>}
          <a href="#builder" className="cta" onClick={() => update(preset)}>
            Replace selections with example ↑
          </a>
        </article>
      </div>
    </section>
  );
}
