"use client";
import { useState } from "react";
import {
  base,
  configure,
  estimate,
  estimateEnquiry,
  kitItems,
  kits,
  money,
  plans,
  policy,
  terms,
  type Config,
} from "./prices";

const additionalServices = [
  "Progressive web app",
  "Android and iOS apps",
  "Customer management and dashboards",
  "Business operations, HR and internal tools",
  "Appointments and reservations",
  "WhatsApp, SMS and email integration",
  "AI assistants that use your documents",
  "Workflow automation",
  "Dedicated engineering",
];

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
  const [c, set] = useState(base);
  const update = (patch: Partial<Config>) => set((previous) => configure(previous, patch));
  const e = estimate(c);
  return (
    <section className="srijn-block srijn-sales" id="builder">
      <div className="frame">
        <h2>Estimate your subscription</h2>
        <p>
          Choose how many months to pay for in advance. Shorter terms increase only the website price. We’ll
          review your requirements before confirming the cost.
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
                values={plans.map((p) => p.name)}
                onPick={(tier) => update({ tier })}
              />
              <Pick
                label="Prepaid billing cycle"
                value={c.term}
                values={terms.map((t) => t.name + (t.premium ? " · +" + t.premium + "%" : " · base rate"))}
                onPick={(term) => update({ term })}
              />
              <small>
                {e.savings
                  ? `The proposed ${policy.discount}% launch discount applies automatically to the annual website price for year one. Eligibility is subject to confirmation.`
                  : "The first-year launch offer is only available with annual prepayment."}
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
                  "Standard store with catalogue · +" + money(policy.store) + "/month",
                ]}
                onPick={(shop) => update({ shop })}
              />
              <small>
                Adding a standard store or catalogue selects Advanced. Custom stores require a separate quote.
                Choosing Basic or Business removes the store, catalogue and checkout.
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
                values={[
                  "Original, business-specific design",
                  "Advanced art direction and animation · quote",
                ]}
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
                values={kits.map((k) => k.name + (k.fee ? " · " + money(k.fee) : ""))}
                onPick={(kit) => update({ kit })}
              />
              {c.kit > 0 && (
                <>
                  <small>
                    Choose deliverables within the package. The fee stays fixed until you remove the last
                    item. Choose “No kit” to remove the charge.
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
              {additionalServices.map((name) => (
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
            <p className="kicker">{e.term.name} estimate</p>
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
                {e.plan.visits + (c.capacity ? 20000 : 0)} visits/month, {e.plan.gb + (c.capacity ? 10 : 0)}{" "}
                GB and {e.plan.minutes + (c.support ? 60 : 0)} minutes/month.
              </p>
              <p>
                Third-party expenses outside totals —{" "}
                {e.thirdParty.join(", ") || "Any provider fees are paid separately"}.
              </p>
            </details>
            <p>Individual quotes excluded — {e.quotes.join(", ") || "None selected"}.</p>
            <small>
              GST is an estimate. We’ll confirm taxes, scope and supplier costs before quoting. No payment is
              taken.
            </small>
            <a className="cta" href={estimateEnquiry(c, e)} target="_blank" rel="noopener noreferrer">
              Discuss on WhatsApp ↗
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}
