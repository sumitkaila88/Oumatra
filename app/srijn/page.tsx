import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SectionDivider } from "@/components/brand/section-divider";
import { serviceName, siteConfig } from "@/lib/site";
import {
  base,
  estimate,
  genericEnquiry,
  kitEnquiry,
  kitItems,
  kits,
  money as rupees,
  planEnquiry,
  plans,
  policy,
} from "./prices";
import { Explorer } from "./explorer";
import "./pricing.css";

import "./srijn.css";

const description =
  "Explore SRIJN, OUMATRA’s subscription service for custom websites, apps and business software. Compare indicative costs and discuss your project.";
const social = {
  title: serviceName + " | " + siteConfig.name,
  description,
  images: ["/brand/social/oumatra-social-avatar.png"],
};

export const metadata: Metadata = {
  title: serviceName,
  description,
  alternates: { canonical: "/srijn" },
  robots: { index: false, follow: false },
  openGraph: { ...social, siteName: siteConfig.name, url: "/srijn", type: "website" },
  twitter: { ...social, card: "summary" },
};

const services = [
  ["Websites", "Introduce your business, show your work and make it easy to get in touch."],
  [
    "Websites you can edit",
    "Use a content management system (CMS) to publish pages, articles and updates yourself.",
  ],
  ["E-commerce", "Show your products, accept payments and manage orders online."],
  [
    "Mobile applications",
    "Give customers a convenient way to book, order or stay connected on iOS and Android.",
  ],
  ["Business software", "Bring customer records, team tasks and reporting into one place."],
  ["AI solutions", "Help your team find answers in documents or respond to common enquiries."],
  [
    "Custom integrations",
    "Connect your existing tools so your team spends less time entering the same information twice.",
  ],
];
const work = [
  {
    name: "KLANS",
    description: "Our local community app",
    href: siteConfig.products.klans,
    mark: "/companies/klans-logo.png",
    screenshot: "/work/klans-desktop.jpg",
  },
  {
    name: "MEMRY",
    description: "Our AI product for the home",
    href: siteConfig.products.memry,
    mark: "/companies/memry-mark.png",
    screenshot: "/work/memry-desktop.jpg",
  },
  {
    name: "Spinecia Rehab",
    description: "Client website for a physiotherapy clinic",
    href: "https://spineciarehab.com/",
    mark: "/work/spinecia-mark.png",
    screenshot: "/work/spinecia-desktop.jpg",
  },
];

const steps = [
  ["Discuss your needs", "Tell us about your customers, goals and budget."],
  ["Review your proposal", "See what we recommend, how long it will take and what it will cost."],
  ["Approve the design", "Agree on the design, scope, price and terms before we build."],
  ["Launch and grow", "We build, test, launch and maintain your technology."],
];
const questions = [
  [
    "Will my website have a unique design?",
    "Yes. Even for a single page, we design the layout around your business, audience and content.",
  ],
  [
    "Is hosting included?",
    "The website plan includes managed hosting and SSL within the stated limits. We’ll discuss options with you if you need more capacity.",
  ],
  [
    "Can I use my existing domain?",
    "Yes. We can connect your domain. You keep ownership and continue to pay your registrar for renewals.",
  ],
  [
    "Can I upgrade my subscription?",
    "Yes. We’ll review your needs and explain any changes to the price, timing and terms before you decide.",
  ],
  [
    "What if I cancel or don’t renew?",
    "Cancellation, refunds and handover terms are still under review. Your proposal will explain notice periods, when hosting ends, which files and data you can take with you and any migration costs before you commit.",
  ],
  [
    "Can I request additional features?",
    "Yes. We’ll estimate the work and ask for your approval before starting anything outside your agreed scope.",
  ],
  [
    "Are there other costs?",
    "Domain renewals, email accounts, licensed content, payment processing and third-party services may cost extra. Your proposal will identify separate charges and who bills you.",
  ],
  [
    "How do I get started?",
    "Contact OUMATRA with a short description of your business and what you’d like to achieve. We’ll discuss the details with you.",
  ],
];

function DiscussProject() {
  return (
    <a className="about-wire__primary" href={genericEnquiry} target="_blank" rel="noopener noreferrer">
      Discuss Your Project <span aria-hidden="true">→</span>
    </a>
  );
}

export default function Srijn() {
  return (
    <main id="main-content" tabIndex={-1} className="srijn">
      <section className="srijn-intro">
        {["left", "right"].map((side) => (
          <Image
            key={side}
            className={`contact-wire__edge contact-wire__edge--${side}`}
            src={`/brand/about/about-hero-wave-${side}.svg`}
            width={360}
            height={520}
            alt=""
          />
        ))}
        <div className="frame">
          <p className="eyebrow">{serviceName}</p>
          <h1>
            Your business deserves <em>its own technology.</em>
          </h1>
          <p>
            OUMATRA designs, builds and maintains custom websites, apps and business software through one
            managed subscription.
          </p>
          <p className="srijn-rate">
            Websites starting at <strong>{rupees(plans[0].price)}/month</strong>, billed annually.
          </p>
          <div className="srijn-actions">
            <DiscussProject />
            <a className="about-wire__secondary" href="#pricing">
              Explore Pricing <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
      </section>

      <section className="srijn-benefits">
        <div className="frame srijn-split">
          <div>
            <h2>
              Made for you.
              <br />
              <em>Built to grow.</em>
            </h2>
            <p>
              SRIJN takes its name from <span lang="sa">सृजन</span>, the Sanskrit word for creation. Every
              design starts with your customers and what they need to do.
            </p>
          </div>
          <dl>
            <div>
              <dt>A predictable cost</dt>
              <dd>
                A subscription can lower the initial cost of a custom build. Your proposal sets out each
                payment so you can compare the total over time.
              </dd>
            </div>
            <div>
              <dt>Ongoing care</dt>
              <dd>
                After launch, we take care of hosting, security updates and maintenance. You can reach us for
                support.
              </dd>
            </div>
            <div>
              <dt>Room to grow</dt>
              <dd>Start with a website. Add bookings or online payments when you’re ready.</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="frame srijn-block srijn-catalogue">
        <h2>What we build</h2>
        <dl>
          {services.map(([name, detail]) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{detail}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="work" className="frame srijn-work" aria-labelledby="work-title">
        <h2 id="work-title">Built by OUMATRA</h2>
        <ul>
          {work.map(({ name, description, href, mark, screenshot }) => (
            <li key={name}>
              <a href={href} target="_blank" rel="noopener noreferrer">
                <Image
                  className="srijn-work-screen"
                  src={screenshot}
                  alt={name + " homepage"}
                  width={1440}
                  height={900}
                  sizes="(max-width: 700px) 89vw, (max-width: 1200px) 30vw, 360px"
                />
                <span className="srijn-work-caption">
                  <Image src={mark} width={38} height={38} alt="" />
                  <span>
                    <strong>{name}</strong>
                    <span>{description}</span>
                  </span>
                  <span aria-hidden="true">↗</span>
                  <span className="sr-only">Opens in a new tab</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section id="pricing" className="srijn-block srijn-sales" tabIndex={-1}>
        <div className="frame">
          <h2>Website pricing</h2>
          <p>
            Every plan includes a unique, responsive design, managed hosting, SSL, domain connection, security
            updates and bug fixes.
          </p>
          <div className="cards">
            {plans.map((plan, tier) => {
              const annual = estimate({ ...base, tier });
              return (
                <article key={plan.name} className={tier === 1 ? "featured" : ""}>
                  <h3>{plan.name}</h3>
                  <div>
                    <p className="offer-label">Launch Offer — {policy.discount}% OFF</p>
                    <p>
                      <s>{rupees(plan.price)}/month</s>
                    </p>
                    <b>{rupees(annual.monthly)}</b> /month
                    <p>
                      <strong>{rupees(annual.subscription)}</strong> prepaid for year one
                    </p>
                  </div>
                  <ul>
                    {plan.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                  <details>
                    <summary>Plan limits</summary>
                    <p>
                      {tier === 0 ? "One page with up to six sections" : "Up to " + plan.pages + " pages"},{" "}
                      {plan.rounds} design {plan.rounds === 1 ? "round" : "rounds"},{" "}
                      {plan.visits.toLocaleString("en-IN")} visits per month and {plan.gb} GB of storage.
                      Includes {plan.minutes} minutes of minor edits per month. Unused minutes expire monthly.
                    </p>
                  </details>
                  <small>
                    Annual prepayment only. Renews at the applicable regular rate, currently{" "}
                    {rupees(annual.renewal)} a year before GST.
                  </small>
                  <a className="cta" href={planEnquiry(plan)} target="_blank" rel="noopener noreferrer">
                    Discuss {plan.name} ↗
                  </a>
                </article>
              );
            })}
          </div>
          <p>
            Subject to founder approval, the first {policy.cohort} paying customers would receive the discount
            on their annual website subscription for the first year only. GST is extra. Launch Kits, add-ons
            and third-party expenses are excluded.
          </p>
          <p>Custom stores, mobile apps, AI and business software are scoped and quoted separately.</p>
          <a className="about-wire__secondary estimate-link" href="#builder">
            Estimate your subscription ↓
          </a>
        </div>
      </section>

      <section className="srijn-block srijn-sales srijn-kit">
        <div className="frame">
          <h2>Business Launch Kit</h2>
          <p>Optional one-time services, priced separately from your website subscription.</p>
          <div className="cards">
            {kits.slice(1).map((kit, i) => (
              <article key={kit.name}>
                <h3>{kit.name}</h3>
                <div>
                  <b>{rupees(kit.fee)}</b> once
                </div>
                <ul>
                  {i > 0 && <li>Everything in {kits[i].name}</li>}
                  {kitItems.slice(kits[i].count, kit.count).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <a className="cta" href={kitEnquiry(kit)} target="_blank" rel="noopener noreferrer">
                  Discuss {kit.name} ↗
                </a>
              </article>
            ))}
          </div>
          <p>
            Prices exclude applicable GST. Domain registration and renewals, mailbox fees and licensing costs
            are separate. We quote complex branding work individually.
          </p>
        </div>
      </section>

      <Explorer />

      <section className="srijn-process srijn-block">
        <div className="frame">
          <h2>How it works</h2>
          <ol className="srijn-columns">
            {steps.map(([name, detail], index) => (
              <li key={name}>
                <span aria-hidden="true">0{index + 1}</span>
                <h3>{name}</h3>
                <p>{detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="frame srijn-block srijn-split srijn-faq">
        <div>
          <h2>Common questions</h2>
          <p>
            Your individual proposal will set out service terms, billing, renewal and cancellation before you
            commit.
          </p>
          <p>
            <Link href="/privacy">Privacy Policy</Link> · <Link href="/terms">Website Terms of Use</Link>
          </p>
        </div>
        <div>
          {questions.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="srijn-close about-wire__promise">
        <div className="about-wire__promise-rings" aria-hidden="true" />
        <div className="frame">
          <h2>
            Let’s build something <em>for your business.</em>
          </h2>
          <SectionDivider />
          <div className="srijn-actions">
            <DiscussProject />
          </div>
        </div>
      </section>
    </main>
  );
}
