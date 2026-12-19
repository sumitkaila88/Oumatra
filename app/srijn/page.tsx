import Link from "next/link";
import { serviceMetadata } from "./metadata";
import { Illustration } from "./illustration";
import { Explorer, Journey, Industries } from "./explorer";
import { Feedback } from "./feedback";
import { catalogue } from "./catalogue";
import { base, common, estimate, kitItems, kits, money, plans, policy, root } from "./model";

export const metadata = serviceMetadata(
  "",
  "",
  "Explore SRIJN, OUMATRA’s proposed subscription service for custom websites, apps and ongoing support. Compare plans and estimate costs.",
);
const standard = estimate(base),
  offer = estimate({ ...base, founding: true });
const steps = [
  ["Explore", "Compare website plans and specialist services."],
  ["Share requirements", "Prepare a project brief. In this preview, you can save it to your device."],
  ["Founder review", "The founder reads the brief and asks about missing details."],
  ["Assess feasibility", "Agree on what to build, what it needs and how long it will take."],
  ["Personal proposal", "The founder estimates work manually and presents costs and exclusions."],
  ["Design concepts", "Explore a direction built around your customers and brand."],
  ["Approval", "Approve the design, delivery criteria and terms."],
  ["Activation", "Start the agreed subscription after approval."],
  ["Build and release", "Develop, test, obtain acceptance and deploy."],
  ["Ongoing care", "Maintain the service and agree on improvements."],
];
export default function Page() {
  return (
    <>
      <section className="wrap intro">
        <div>
          <h1>
            <span className="kicker">SRIJN</span>
            Your business evolves. <em>Your technology should too.</em>
          </h1>
          <p>
            With SRIJN, OUMATRA designs, builds and maintains your website on subscription. Start with a
            single page and add a store, an app or automation as you grow.
          </p>
          <p className="price">
            From <strong>{money(standard.monthly)}/month</strong> effective · {money(standard.subscription)}{" "}
            prepaid annually before GST.
          </p>
          <div className="actions">
            <a href="#plans" className="cta">
              Explore pricing ↓
            </a>
            <a className="cta outline" href="#design">
              Explore designs
            </a>
          </div>
          <small>Preview only. Prices and terms are proposed. Subscriptions aren’t open yet.</small>
        </div>
        <Illustration />
      </section>
      <section id="design" className="dark">
        <div className="wrap">
          <h2>
            A design shaped by <em>your business.</em>
          </h2>
          <p>
            SRIJN takes its name from the Sanskrit word <span lang="sa">सृजन</span>, meaning creation. We
            design each site around your audience and content, even on the first plan. We reuse the tools that
            handle publishing and bookings while creating an original layout for every business.
          </p>
          <div className="showcase">
            <div className="atelier">
              <span>FORM / 08 &nbsp; &nbsp; &nbsp; Architecture</span>
              <strong>
                Space
                <br />
                to live.
              </strong>
              <svg viewBox="0 0 240 260" aria-hidden="true">
                <path fill="#bd8965" d="M0 80L160 0v260H0z" />
                <path fill="#80513f" d="M160 0l80 62v198h-80" />
                <path fill="#f2c691" d="M16 260V142a65 65 0 0 1 130 0v118" />
                <path fill="#553d35" d="M47 260V154a49 49 0 0 1 99 0v106" />
                <path fill="#edbf91" d="M0 232h170v28H0" />
                <path fill="#c09071" d="M0 240h190v20H0" />
                <path fill="#f8dbb3" d="M0 249h218v11H0" />
              </svg>
              <span>View projects ↗</span>
            </div>
            <div className="tea">
              <span>HARVEST &nbsp; / &nbsp; SMALL BATCH TEA</span>
              <svg viewBox="0 0 300 160" aria-hidden="true">
                <ellipse cx="150" cy="135" rx="117" ry="15" fill="#183f32" />
                {[0, 1, 2].map((i) => (
                  <g
                    key={i}
                    transform={`translate(${37 + i * 77},${i === 1 ? 6 : 26}) rotate(${(i - 1) * 9} 34 110)`}
                  >
                    <rect width="69" height="112" rx="9" fill={["#f5bd71", "#d6e5af", "#efa791"][i]} />
                    <path d="M1 15h67M0 93h69" stroke="#33563e" />
                    <circle cx="34" cy="48" r="18" fill="#254635" />
                    <path d="M34 59Q14 31 34 47Q56 26 34 59" fill="#fdeaca" />
                    <text x="34" y="80" textAnchor="middle" fill="#254635" fontFamily="Georgia" fontSize="11">
                      {["Spice", "Meadow", "Bloom"][i]}
                    </text>
                  </g>
                ))}
              </svg>
              <strong>Steep slowly.</strong>
              <span>Shop the collection →</span>
            </div>
            <div className="kinetic">
              <span>KINETIC &nbsp; / &nbsp; RUN CLUB</span>
              <strong>
                MOVE
                <br />
                AS ONE.
              </strong>
              <svg viewBox="0 0 320 180" aria-hidden="true">
                {Array.from({ length: 12 }, (_, i) => (
                  <ellipse
                    key={i}
                    cx={120 + i * 9}
                    cy={90 - i * 2}
                    rx="110"
                    ry="50"
                    transform="rotate(-32 160 90)"
                    fill="none"
                    stroke="#ddfc62"
                    strokeWidth="3"
                  />
                ))}
              </svg>
              <span>Next run &nbsp; Saturday 06.30 ↗</span>
            </div>
          </div>
          <small>Fictional design studies for an architecture studio, a tea shop and a running club.</small>
        </div>
      </section>
      <section className="wrap" id="plans">
        <p className="kicker">Proposed annual prepayment · GST extra</p>
        <h2>Compare website plans</h2>
        <p>
          If your content rarely changes, we can handle edits for you. Choose a content management system
          (CMS) to publish updates yourself. {common} are included across all three tiers.
        </p>
        <div className="cards">
          {plans.map((p, i) => (
            <article key={p.name} className={i === 1 ? "featured" : ""}>
              <h3>{p.name}</h3>
              <div>
                <b>{money(p.price)}</b> /month
              </div>
              <strong>{money(p.price * 12)} prepaid annually</strong>
              <p>{p.detail}</p>
              <ul>
                <li>{p.pages === 1 ? "One page" : "Up to " + p.pages + " pages"}</li>
                <li>
                  {p.rounds} initial revision {p.rounds === 1 ? "round" : "rounds"}
                </li>
                <li>
                  {p.visits.toLocaleString("en-IN")} visits/month · {p.gb} GB
                </li>
                <li>{p.minutes} min of edits per month</li>
              </ul>
            </article>
          ))}
        </div>
        <p>
          Email support on business days with a proposed two-business-day first response. Unused edit time
          expires monthly. Extra work needs approval.
        </p>
        <div className="actions plan-links">
          <a className="cta" href="#builder">
            Build your estimate ↓
          </a>
          <Link className="cta outline" href={root + "/guide#billing"}>
            How billing works →
          </Link>
        </div>
        <div className="offer">
          <div>
            <p className="kicker">Proposed founding offer · Year one</p>
            <h3>{money(offer.monthly)}/month effective</h3>
            <p>
              {money(offer.subscription)} prepaid for 12 months. The entry plan renews at the applicable
              regular price, currently modelled at {money(standard.subscription)}/year. GST extra.
            </p>
          </div>
          <p>
            {policy.discount}% off the first year of annual website service for the first {policy.cohort}{" "}
            paying customers, subject to approval. The launch kit, premium integrations, add-ons and
            third-party costs are excluded.
          </p>
        </div>
      </section>
      <section className="tint" id="catalogue">
        <div className="wrap pair">
          <div>
            <h2>What you can add</h2>
            <p>
              Choose a service to see what’s included, what we’ll need from you and which costs a provider may
              charge separately.
            </p>
          </div>
          <div>
            {catalogue.map(([name, level, needs, infra, fees, rate]) => (
              <details key={name}>
                <summary>{name}</summary>
                <p>
                  <strong>
                    {level} · {rate}
                  </strong>
                </p>
                <p>
                  <strong>What’s needed</strong> — {needs}.<br />
                  How it runs — {infra}.<br />
                  Supplier costs — {fees}.
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <section className="wrap" id="kit">
        <p className="kicker">Optional · One-time creation fee</p>
        <h2>Business Launch Kit</h2>
        <div className="cards">
          {kits.slice(1).map((k, i) => (
            <article key={k.name}>
              <h3>{k.name}</h3>
              <b>
                {money(k.fee)}
                {i === 2 ? "+" : ""}
              </b>
              <ul>
                {i > 0 && <li>Everything in {kits[i].name}</li>}
                {kitItems.slice(kits[i].count, k.count).map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <p>
          GST extra. Registration, renewals, mailbox subscriptions and licensed assets are separate supplier
          costs. Confirm the deliverables before work begins.
        </p>
      </section>
      <div className="tint">
        <Explorer />
      </div>
      <Journey />
      <Industries />
      <section className="wrap">
        <h2>From brief to ongoing care</h2>
        <ol className="steps">
          {steps.map(([name, text], i) => (
            <li key={name}>
              <span>{String(i + 1).padStart(2, "0")}</span>
              <h3>{name}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
        <Link href={root + "/rfp"} className="cta">
          Prepare your project brief →
        </Link>
      </section>
      <section className="dark">
        <div className="wrap pair">
          <div>
            <h2>What happens after year one?</h2>
          </div>
          <div>
            <p>
              We’re exploring lighter maintenance plans, loyalty benefits and a separate source-code buyout.
              Your business would keep its domain and data. Cancellation, handover and ownership terms need
              legal review.
            </p>
            <Link className="cta" href={root + "/guide"}>
              Read the SRIJN service guide →
            </Link>
          </div>
        </div>
      </section>
      <Feedback />
    </>
  );
}
