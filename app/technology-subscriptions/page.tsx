import type { Metadata } from "next";
import { Illustration } from "./illustration";
import { Explorer } from "./explorer";
import { money, options, plans } from "./model";
import "./concept.css";

export const metadata: Metadata = {
  title: "Technology Subscriptions — Concept Preview",
  description:
    "Explore proposed monthly plans for websites, mobile apps, business software and AI. Build an estimate and share feedback with OUMATRA.",
  alternates: { canonical: "/technology-subscriptions" },
  robots: { index: false, follow: false },
};

const services = [
  [
    "Websites",
    plans.Starter.price,
    "Business websites, portfolios, landing pages and professional service sites.",
    "M3 5h26v22H3zM3 11h26M7 8h1m3 0h1",
  ],
  [
    "E-commerce",
    options.store.price,
    "Online stores with product catalogues, payment integrations and order management.",
    "M5 10h22l2 18H3zM11 14V8a5 5 0 0 1 10 0v6",
  ],
  [
    "Mobile Applications",
    options.mobile.price,
    "Standardised, branded iOS and Android apps for business teams and customer engagement.",
    "M10 2h12q3 0 3 3v22q0 3-3 3H10q-3 0-3-3V5q0-3 3-3M14 25h4",
  ],
  [
    "Business Software",
    options.dashboard.price,
    "CRM, internal dashboards, workflow management and business automation.",
    "M3 4h11v14H3zM18 4h11v8H18zM3 22h11v6H3zM18 16h11v12H18z",
  ],
  [
    "AI Solutions",
    options.chatbot.price,
    "AI chatbots, knowledge assistants, document intelligence and workflow automation.",
    "M14 3Q15 16 27 17Q15 18 14 30Q13 18 1 17Q13 16 14 3ZM26 2v8m-4-4h8",
  ],
  [
    "Custom Development",
    null,
    "Dedicated development capacity for complex applications, custom integrations and continuous product engineering.",
    "M10 8l-8 8 8 8M22 8l8 8-8 8M19 4l-6 24",
  ],
] as const;

const steps = [
  ["Tell us about your business", "Share your requirements, goals and the tools you already use."],
  ["Choose your subscription", "Match a plan to your needs and agree on scope and allowances."],
  [
    "We build and launch",
    "Professional engineers use AI-assisted development and check quality before launch.",
  ],
  ["Keep evolving", "Request improvements, add capabilities and upgrade as your business grows."],
];
const credits = [
  ["Update text or images", 1],
  ["Add a section", 2],
  ["Add a website page", 5],
  ["Add an enquiry form", 5],
  ["Integrate appointment booking", 15],
  ["Integrate a payment gateway", 20],
];
const questions = [
  [
    "Why subscribe instead of purchasing a website?",
    "Monthly payments spread the initial cost and cover ongoing care. Buying outright may cost less over time, especially if you rarely need changes.",
  ],
  [
    "What happens if I cancel?",
    "We’re evaluating notice periods, data export, migration support and when hosting would end. No cancellation policy has been set.",
  ],
  [
    "Will I own my website and source code?",
    "You would retain your data and domain. Code ownership and a possible buyout are under review. A subscription would not automatically transfer the source code.",
  ],
  [
    "Is hosting included?",
    "All proposed website tiers include managed hosting and SSL. Exceptional traffic or storage could cost extra.",
  ],
  [
    "Can I use my existing domain?",
    "Yes. The proposal includes connecting your domain. Registration and renewal would remain separate.",
  ],
  [
    "Can I upgrade my website to a mobile application?",
    "We could add a branded app alongside your site after assessing which data and workflows can be reused. Custom features need a quote.",
  ],
  [
    "Are all development changes included?",
    "Each plan allows a defined number of minor changes each month. Larger work would be scoped and approved separately.",
  ],
  [
    "Is my website developed entirely by AI?",
    "No. Engineers would guide the design, development, testing and release, using AI to assist them.",
  ],
  [
    "Can you build a completely custom application?",
    "We’re exploring dedicated engineering capacity under a tailored subscription, subject to feasibility and a separate estimate.",
  ],
  [
    "Are there additional charges?",
    "Domain registration, premium integrations, third-party fees, exceptional usage and work beyond your allowance may cost extra. We propose agreeing costs before work begins.",
  ],
  [
    "Is this service currently available?",
    "No. This is a concept for market validation. You can explore an estimate and prepare feedback, but you can’t subscribe or pay.",
  ],
];

export default function Concept() {
  return (
    <main className="ts" id="main-content" tabIndex={-1}>
      <section className="wrap intro">
        <div>
          <p className="kicker">Technology subscriptions · Concept preview</p>
          <h1>
            Why buy technology when you can <em>subscribe to it?</em>
          </h1>
          <p>
            Get professionally developed websites, mobile apps, business software and AI solutions through
            simple monthly subscriptions. No massive upfront development bills. No complicated technology
            management. Just technology that grows with your business.
          </p>
          <p className="price">
            Websites starting at <strong>₹999/month</strong>
          </p>
          <div className="actions">
            <a className="cta" href="#plans">
              Explore Plans <span aria-hidden="true">↓</span>
            </a>
            <a className="cta outline" href="#builder">
              Build Your Subscription
            </a>
          </div>
          <small>Proposed pricing for feedback only. No subscriptions are available yet.</small>
        </div>
        <Illustration />
      </section>
      <section className="dark">
        <div className="wrap">
          <p className="kicker">Two ways to fund a website</p>
          <h2>
            Subscribe to technology. <em>Not development bills.</em>
          </h2>
          <div className="pair comparison">
            <div>
              <h3>Traditional development</h3>
              <strong>₹30,000 upfront</strong>
              <p>
                A large initial build cost, plus separate hosting and maintenance. Each change can cost extra.
                Depending on one developer can complicate upgrades.
              </p>
            </div>
            <div>
              <h3>OUMATRA subscription</h3>
              <strong>₹999/month</strong>
              <p>
                Predictable pricing with managed hosting, maintenance and a defined allowance for ongoing
                improvements. Upgrade as your business grows.
              </p>
            </div>
          </div>
          <p>
            Illustration only. At ₹999 a month, the subscription totals ₹11,988 in year one and ₹30,969 after
            31 months, exceeding the one-time build cost. Actual scope and running costs may differ.
          </p>
        </div>
      </section>
      <section className="wrap">
        <p className="kicker">Six starting points</p>
        <h2>Explore technology subscriptions</h2>
        <div className="cards">
          {services.map(([name, price, detail, path]) => (
            <article key={name}>
              <svg viewBox="0 0 32 32" aria-hidden="true">
                <path d={path} />
              </svg>
              <h3>{name}</h3>
              <p>{detail}</p>
              <strong>{price ? `From ${money(price)}/month` : "Tailored subscription"}</strong>
            </article>
          ))}
        </div>
        <p>All prices are indicative and subject to scope, feasibility and commercial validation.</p>
      </section>
      <Explorer>
        <section className="wrap">
          <p className="kicker">How it works</p>
          <h2>From first conversation to ongoing care</h2>
          <ol className="steps">
            {steps.map(([step, detail], i) => (
              <li key={step}>
                <span>0{i + 1}</span>
                <h3>{step}</h3>
                <p>{detail}</p>
              </li>
            ))}
          </ol>
        </section>
        <section className="tint">
          <div className="wrap pair">
            <div>
              <p className="kicker">Development credits</p>
              <h2>What counts as a change?</h2>
              <p>
                We’re exploring credits so you could see how much work a request uses before approving it.
                These examples are illustrative. Monthly credit limits and how they relate to minor changes
                are still open.
              </p>
            </div>
            <dl>
              {credits.map(([task, n]) => (
                <div key={task}>
                  <dt>{task}</dt>
                  <dd>
                    {n} {n === 1 ? "credit" : "credits"}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
        <section className="wrap pair">
          <div>
            <p className="kicker">Ownership and transparency</p>
            <h2>Your data. Your domain.</h2>
            <p>
              Under the proposed model, you would own your business data and domains. We would define
              development allowances, explain monthly costs, offer flexible upgrades and ask for approval
              before charging for extra work.
            </p>
            <p>
              Detailed ownership, cancellation, minimum commitments, source-code buyout and migration options
              are still being evaluated.
            </p>
          </div>
          <div>
            <h2 className="minor">Frequently asked questions</h2>
            {questions.map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>
      </Explorer>
    </main>
  );
}
