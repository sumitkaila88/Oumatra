"use client";
import { useContext, useState, useRef } from "react";
import Link from "next/link";
import { SelectionContext } from "../selection";
import { estimate, money, root, terms, policy } from "../model";

type Field = [string, string, string[]?];
const yes = ["No", "Yes", "Unsure"];
const sections = ["Business", "Scope", "Design", "Operations", "Contact", "Review"];
export default function Brief() {
  const { c } = useContext(SelectionContext);
  const e = estimate(c);
  const [step, set] = useState(0);
  const heading = useRef<HTMLHeadingElement>(null);
  const [data, change] = useState<Record<string, string>>({});
  const [consent, agree] = useState(false);
  const [message, status] = useState("");
  const withSite = data.project !== "Application or software only";
  const has = (word: string) => c.extras.some((x) => x.includes(word));
  const defaults: Record<string, string> = {
    project: c.extras.length ? "Website and software" : "Website",
    duration: e.term.name,
    cms: c.tier === 2 ? "Yes" : "No",
    commerce: ["None", "Catalogue", "Online store"][c.shop],
    payment: c.shop !== 2 ? "None" : ["Manual", "Hosted gateway", "Custom"][c.payment],
    mobile: has("Android") || has("Progressive") ? "Yes" : "No",
    ai: has("AI") ? "Yes" : "No",
    branding: c.kit ? "Need help" : "Unsure",
  };
  const value = (id: string) => data[id] ?? defaults[id] ?? "";
  const fields: Field[][] = [
    [
      ["name", "Business name"],
      ["industry", "Industry"],
      ["project", "Project type", ["Website", "Website and software", "Application or software only"]],
      ["site", "Existing website?", yes],
      ...(value("site") === "Yes" ? [["url", "Existing website address"] as Field] : []),
      ["domain", "Domain available?", yes],
      ["goal", "Business objectives"],
      ["audience", "Target audience"],
    ],
    [
      ...(withSite
        ? ([
            ["pages", "Required pages"],
            ["cms", "Need to edit content yourself?", yes],
            ...(value("cms") === "Yes" ? [["publishing", "Who publishes what, and how often?"]] : []),
          ] as Field[])
        : []),
      ["features", "Required functionality and workflows"],
      ["commerce", "E-commerce", ["None", "Catalogue", "Online store"]],
      ...(value("commerce") !== "None"
        ? [["products", "Product count, variants and fulfilment"] as Field]
        : []),
      ["payment", "Payment requirements", ["None", "Manual", "Hosted gateway", "Custom"]],
      ...(["Hosted gateway", "Custom"].includes(value("payment"))
        ? [["gateway", "Provider, currencies and checkout requirements"] as Field]
        : []),
      ["integrations", "Third-party tools and integrations"],
      ["mobile", "Mobile application?", yes],
      ...(value("mobile") === "Yes" ? [["platforms", "Platforms and device features"] as Field] : []),
      ["ai", "AI features?", yes],
      ...(value("ai") === "Yes"
        ? [["sources", "Use cases, approved knowledge sources and human review"] as Field]
        : []),
    ],
    [
      ["style", "Design preferences"],
      ["references", "Reference websites"],
      ["branding", "Branding available?", ["Ready", "Partial", "Need help", "Unsure"]],
      ["content", "Copy and visuals available?", ["Ready", "Partial", "Need help", "Unsure"]],
    ],
    [
      ["scale", "Expected visits, users and storage"],
      ["budget", "Budget range and currency"],
      ["duration", "Preferred prepaid term", terms.map((t) => t.name)],
      ["timeline", "Delivery timeline and milestones"],
      ["care", "Ongoing support expectations"],
    ],
    [
      ["contact", "Contact name (fictional)"],
      ["email", "Contact email (use example.com)"],
    ],
  ];
  function go(n: number) {
    set(n);
    status("");
    requestAnimationFrame(() => heading.current?.focus());
  }
  const scope = withSite
    ? {
        website: e.plan.name,
        term: e.term.name,
        foundingScenario: c.founding,
        monthly: e.monthly,
        upfrontWithEstimatedGST: e.total,
        gstAssumption: policy.tax,
        renewalExGST: e.renewal,
        recurringPerMonth: e.recurring,
        oneTime: e.once,
        kit: c.items,
        initialDesignRounds: e.plan.rounds + c.revision,
        domainAdministration: c.domain ? "OUMATRA" : "Customer",
        firstCycleExGST: e.subscription,
        estimatedGST: e.tax,
        quotes: e.quotes,
        thirdParty: e.thirdParty,
      }
    : null;
  const answers = fields.map((rows, i) => ({
    section: sections[i],
    answers: Object.fromEntries(
      rows.filter(([id]) => value(id).trim()).map(([id, label]) => [label, value(id).trim()]),
    ),
  }));
  function download() {
    if (!consent) return;
    const file = {
      service: "SRIJN",
      version: "2.0",
      status: "Draft for manual review only",
      currency: "INR",
      calculatorSnapshot: scope,
      additionalInterests: c.extras,
      requirements: answers,
      localExportConfirmed: consent,
    };
    const url = URL.createObjectURL(new Blob([JSON.stringify(file, null, 2)], { type: "application/json" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "oumatra-srijn-brief.json";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    status("Check your downloads for oumatra-srijn-brief.json. Nothing was submitted.");
  }
  return (
    <section className="wrap brief">
      <h1>Your SRIJN project brief</h1>
      <p>
        Use fictional details only. No uploads, account or submission. Answers live in this tab until you
        leave or reload. Downloading saves a file on your device. Never include credentials, payment details
        or sensitive records.
      </p>
      <div className="actions">
        {sections.map((name, i) => (
          <button key={name} aria-pressed={step === i} onClick={() => go(i)}>
            {i + 1}. {name}
          </button>
        ))}
      </div>
      <article>
        <h2 className="minor" tabIndex={-1} ref={heading}>
          {step + 1} / 6 · {sections[step]}
        </h2>
        {step < 5 ? (
          <form
            method="dialog"
            autoComplete="off"
            onSubmit={(event) => {
              event.preventDefault();
              go(step + 1);
            }}
          >
            {fields[step].map(([id, label, choices]) => {
              const props = {
                id,
                name: id,
                value: value(id),
                onChange: (
                  ev: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
                ) => {
                  change({ ...data, [id]: ev.target.value });
                  agree(false);
                },
              };
              return (
                <label key={id}>
                  {label}
                  {choices ? (
                    <select {...props}>
                      <option value="" disabled>
                        Choose one
                      </option>
                      {choices.map((x) => (
                        <option key={x}>{x}</option>
                      ))}
                    </select>
                  ) : ["name", "industry", "url", "contact", "email", "budget"].includes(id) ? (
                    <input {...props} type={id === "email" ? "email" : "text"} maxLength={180} />
                  ) : (
                    <textarea {...props} rows={2} maxLength={1600} />
                  )}
                </label>
              );
            })}
            <div className="actions">
              {step > 0 && (
                <button type="button" className="cta outline" onClick={() => go(step - 1)}>
                  Back
                </button>
              )}
              <button type="submit" className="cta">
                {step === 4 ? "Review brief" : "Continue"} →
              </button>
            </div>
          </form>
        ) : (
          <>
            {scope && (
              <div>
                <h3>Your estimate</h3>
                <p>
                  {scope.website} · {scope.term} · {money(scope.upfrontWithEstimatedGST)} including estimated
                  GST. Changes to your brief won’t change this estimate. OUMATRA would review both before
                  quoting.
                </p>
                <details>
                  <summary>See what’s included</summary>
                  <ul>
                    {e.recurring.map(([label, amount]) => (
                      <li key={label}>
                        {label} · {money(amount)}/month
                      </li>
                    ))}
                    {e.once.map(([label, amount]) => (
                      <li key={label}>
                        {label} · {money(amount)} once
                      </li>
                    ))}
                    {e.savings > 0 && <li>First-year saving · {money(e.savings)}</li>}
                    <li>First cycle before GST · {money(e.subscription)}</li>
                    <li>
                      Estimated GST ({policy.tax}%) · {money(e.tax)}
                    </li>
                    <li>Renewal before GST · {money(e.renewal)}</li>
                    <li>Design rounds · {scope.initialDesignRounds}</li>
                    <li>Domain managed by {scope.domainAdministration}</li>
                    {c.items.length > 0 && <li>Launch Kit · {c.items.join(", ")}</li>}
                    {e.quotes.length > 0 && <li>Separate quote · {e.quotes.join(", ")}</li>}
                    {e.thirdParty.length > 0 && <li>Provider costs · {e.thirdParty.join(", ")}</li>}
                  </ul>
                </details>
              </div>
            )}
            {c.extras.length > 0 && <p>Additional interests — {c.extras.join(", ")}</p>}
            {answers.map(({ section, answers }, i) => (
              <section key={section}>
                <h3>{section}</h3>
                {Object.entries(answers).map(([key, v]) => (
                  <p key={key}>
                    <strong>{key}</strong> — {v}
                  </p>
                ))}
                <button onClick={() => go(i)} className="reset">
                  Edit {section.toLowerCase()}
                </button>
              </section>
            ))}
            <label className="choice">
              <input type="checkbox" checked={consent} onChange={(ev) => agree(ev.target.checked)} />I confirm
              this is fictional information and agree to save the draft locally. This gives no permission to
              contact me.
            </label>
            <button className="cta" disabled={!consent} onClick={download}>
              Download your brief
            </button>
            <p role="status">{message}</p>
          </>
        )}
      </article>
      <p>
        <Link href={root + "#builder"}>Return to SRIJN pricing</Link> ·{" "}
        <Link href={root + "/guide#privacy"}>Draft privacy notice</Link>
      </p>
    </section>
  );
}
