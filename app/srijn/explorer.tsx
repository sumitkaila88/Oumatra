"use client";
import { useEffect, useRef, useState } from "react";
import { plans, kits, initial, estimate, money, domains, capabilities, type Selection } from "./prices";
import "./pricing.css";

const industries = [
  "Local business or professional services",
  "Retail or e-commerce",
  "Healthcare or wellness",
  "Hospitality or food",
  "Education or community",
  "Startup or technology business",
  "Other",
];

function Features({ items }: { items: readonly string[] }) {
  return (
    <ul>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function Summary({ selection }: { selection: Selection }) {
  const e = estimate(selection);
  const panel = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = panel.current!;
    // Let long quotes scroll with the page so the enquiry link stays reachable.
    function checkFit() {
      const top = parseFloat(getComputedStyle(element).top);
      element.classList.toggle("estimate-tall", element.offsetHeight + top > window.innerHeight);
    }
    const observer = new ResizeObserver(checkFit);
    observer.observe(element);
    window.addEventListener("resize", checkFit);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", checkFit);
    };
  }, []);
  return (
    <aside ref={panel} className="estimate-total">
      <h3>Your first-year estimate</h3>
      <div className="estimate-rows">
        <div className="estimate-row">
          <span>Website plan (regular annual)</span>
          <span>{e.annual ? money(e.annual) : "To be scoped"}</span>
        </div>
        <div className="estimate-row saving">
          <span>Launch offer</span>
          <span>{e.savings ? "−" + money(e.savings) : "—"}</span>
        </div>
        <div className="estimate-row">
          <span>One-time launch kit</span>
          <span>{money(e.fee)}</span>
        </div>
      </div>
      {e.quotes.length > 0 && (
        <div className="quote-summary">
          <span>Additional scope to discuss</span>
          <Features items={e.quotes} />
        </div>
      )}
      <div role="status" aria-atomic="true">
        <div className="total-label">
          {e.quotes.length ? "Subtotal for priced items only" : "Annual prepaid + one-time charges"}
        </div>
        <div className="total-amount">{e.total}</div>
      </div>
      <small>
        GST extra, where applicable. Additional scope and domain charges are not included unless priced above.
        Final scope, costs and offer eligibility confirmed in conversation.
      </small>
      <a href={e.href} target="_blank" rel="noopener noreferrer" className="btn peach">
        Discuss this estimate ↗
      </a>
    </aside>
  );
}

export function Explorer() {
  const [selection, setSelection] = useState(initial);
  const update = (patch: Partial<Selection>) => setSelection((prev) => ({ ...prev, ...patch }));
  const { business, plan, extras, kit, offer, domain } = selection;
  const custom = plan === "Custom";
  return (
    <>
      <section className="section" id="pricing">
        <div className="frame">
          <div className="pricing-heading">
            <h2>A starting point for every business.</h2>
            <p className="lead">Choose a website subscription that fits your current needs.</p>
          </div>
          <div className="plans">
            {plans.map((p) => {
              const featured = p.name === "Business";
              return (
                <article key={p.name} className={featured ? "plan featured" : "plan"}>
                  <h3>{p.name}</h3>
                  <p className="plan-description">{p.description}</p>
                  <div className="plan-price-wrap">
                    <span className="launch-label">Launch offer · 20% off</span>
                    <div className="plan-amount">
                      <s>
                        <span className="sr-only">Regular price </span>
                        {money(p.price)}
                      </s>
                      <strong>{money(p.launch)}</strong>
                      <span>/mo</span>
                    </div>
                    <p className="annual">
                      <strong>{money(p.launch * 12)}</strong> first-year prepaid
                      <br />
                      <span>Regular annual price {money(p.price * 12)}</span>
                    </p>
                  </div>
                  <Features items={p.features} />
                  <a
                    className={featured ? "btn peach" : "btn"}
                    href="#estimate"
                    onClick={() => update({ plan: p.name })}
                  >
                    Choose {p.name} →
                  </a>
                </article>
              );
            })}
          </div>
          <p className="fine">
            12-month prepaid commitment. Launch monthly equivalents are rounded down to whole rupees.
            Indicative pricing excludes GST and separately scoped domain registration, third-party fees or
            additional work. Renewal is at the applicable regular price. Final deliverables are agreed before
            starting.
          </p>
          <div id="estimate" tabIndex={-1} className="estimate">
            <div className="estimate-controls">
              <h2>Build your estimate.</h2>
              <p className="lead">
                Start with a website plan or tell us about a custom project. Choose the capabilities you may
                need.
              </p>
              <div className="field">
                <label htmlFor="business-type">
                  Type of business <span className="optional">(optional)</span>
                </label>
                <select
                  id="business-type"
                  value={business}
                  onChange={(e) => update({ business: e.target.value })}
                >
                  <option value="">Select your business type</option>
                  {industries.map((i) => (
                    <option key={i}>{i}</option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="plan-choice">Website or project</label>
                <select id="plan-choice" value={plan} onChange={(e) => update({ plan: e.target.value })}>
                  {plans.map((p) => (
                    <option key={p.name} value={p.name}>
                      {p.name} — {money(offer ? p.launch : p.price)}/month{offer ? " launch offer" : ""}
                    </option>
                  ))}
                  <option value="Custom">Custom project — request a quote</option>
                </select>
              </div>
              <fieldset className="est-addons">
                <legend>What else would you like?</legend>
                <p className="field-note">Optional capabilities, quoted separately where needed.</p>
                <div className="addon-grid">
                  {capabilities.map((item) => (
                    <label key={item}>
                      <input
                        type="checkbox"
                        checked={extras.includes(item)}
                        onChange={(e) =>
                          update({
                            extras: e.target.checked ? [...extras, item] : extras.filter((x) => x !== item),
                          })
                        }
                      />
                      <span>{item}</span>
                    </label>
                  ))}
                </div>
                {plan === "Advanced" && extras.includes(capabilities[0]) && (
                  <p id="cms-note">
                    Advanced already supports agreed content management; any extra CMS requirements can be
                    scoped separately.
                  </p>
                )}
              </fieldset>
              <div className="field">
                <label htmlFor="domain-choice">Domain name</label>
                <select
                  id="domain-choice"
                  value={domain}
                  onChange={(e) => update({ domain: e.target.value })}
                >
                  {domains.map((d) => (
                    <option key={d}>{d}</option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="kit-choice">
                  Business Launch Kit <span className="optional">(optional)</span>
                </label>
                <select id="kit-choice" value={kit} onChange={(e) => update({ kit: e.target.value })}>
                  <option value="">No kit</option>
                  {kits.map((k) => (
                    <option key={k.name} value={k.name}>
                      {k.name} — {money(k.price)} one-time
                    </option>
                  ))}
                </select>
              </div>
              <label className="check">
                <input
                  type="checkbox"
                  checked={!custom && offer}
                  disabled={custom}
                  onChange={(e) => update({ offer: e.target.checked })}
                />{" "}
                Include the first-year launch offer
              </label>
            </div>
            <Summary selection={selection} />
          </div>
        </div>
      </section>
      <section className="section launch" id="launch-kit">
        <div className="frame kit-inner">
          <div>
            <h2>
              Start with an <em>identity.</em>
            </h2>
            <p className="lead">
              Launching something new? The optional Business Launch Kit helps establish a consistent brand
              before it goes digital.
            </p>
            <p className="fine">One-time pricing, separate from website subscriptions.</p>
          </div>
          <div className="kits">
            {kits.map((k) => (
              <article className="kit" key={k.name}>
                <h3>{k.name}</h3>
                <strong>{money(k.price)}</strong>
                <Features items={k.features} />
                <a className="btn secondary" href="#estimate" onClick={() => update({ kit: k.name })}>
                  Add to estimate<span className="sr-only"> — {k.name}</span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
