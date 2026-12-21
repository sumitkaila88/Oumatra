import type { Metadata } from "next";
import Image from "next/image";
import { serviceName, siteConfig } from "@/lib/site";
import { Explorer } from "./explorer";
import { Journey } from "./journey";
import { plans, money, whatsapp } from "./prices";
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

const work = [
  {
    name: "KLANS",
    description: "Community platform & mobile app",
    href: siteConfig.products.klans,
    screenshot: "/work/klans-desktop.jpg",
  },
  {
    name: "MEMRY",
    description: "AI-powered personal memory assistant",
    href: siteConfig.products.memry,
    screenshot: "/work/memry-desktop.jpg",
  },
  {
    name: "Spinecia Rehab",
    description: "Healthcare website",
    href: "https://spineciarehab.com/",
    screenshot: "/work/spinecia-desktop.jpg",
  },
];

const basic = plans[0];
const faq = [
  [
    "Will my website use a template?",
    "No. Our approach is to create a design for your specific business, using reusable engineering foundations behind the scenes.",
  ],
  [
    "How does billing work?",
    `Our proposed basic website entry plan is ${money(basic.price)} per month equivalent, prepaid for 12 months at ${money(basic.price * 12)} before applicable GST. Eligible launch customers can receive 20% off the first year.`,
  ],
  [
    "Can I use my existing domain?",
    "Yes. Existing-domain connection is part of the planned website scope; new registrations and third-party fees are separate where required.",
  ],
  [
    "What if my requirements grow?",
    "We can explore additional features, e-commerce, apps or AI. We agree scope and separate pricing before proceeding.",
  ],
  [
    "What is included in the website subscription?",
    "Customer-specific design, responsive development, managed hosting, SSL, existing-domain connection and agreed ongoing care. The exact features and deliverables depend on your chosen plan and confirmed project scope.",
  ],
  [
    "How long will it take to launch my website?",
    "We agree the delivery timeline after discussing your requirements, content and feedback. A straightforward website and a complex application will have different timelines.",
  ],
  [
    "Can I request changes after launch?",
    "Yes. Agreed minor updates and maintenance are covered within your plan's scope. We discuss and price additional feature development separately before work begins.",
  ],
  [
    "Can I update content myself?",
    "We can include content management in the appropriate website plan and scope. This is especially useful for businesses that publish regular updates, products, articles or listings.",
  ],
  [
    "Can you build an online store or mobile app?",
    "Yes. E-commerce, mobile apps, payment gateways, reservation systems, AI and business software are assessed individually. We propose a suitable subscription or hybrid development model rather than promising every solution under a basic website plan.",
  ],
  [
    "Is the Business Launch Kit compulsory?",
    "No. It is an optional one-time service for businesses that need help establishing their branding and digital presence. If you have your own brand assets, you can start directly with a website.",
  ],
  [
    "Are hosting and domain registration included?",
    "Managed hosting and SSL for the agreed website scope are included. Domain registration, renewal, business email, external subscriptions and transaction fees may involve separate supplier charges.",
  ],
  [
    "What happens after the first year?",
    "We discuss renewal, upgrades and any transition arrangements before your commitment ends. The launch offer is for the eligible first year, with subsequent pricing and terms confirmed before renewal.",
  ],
  [
    "Can I stop the subscription or transfer my site?",
    "The entry website plan has a 12-month prepaid commitment. Cancellation, migration and source-code arrangements are agreed in the project proposal before you sign up.",
  ],
  [
    "Who owns the website and my data?",
    "We agree data, domain, source-code ownership and exit arrangements up front in the project agreement.",
  ],
];
const serviceIcons = {
  website: (
    <>
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <path d="M12 17v4m-4 0h8" />
    </>
  ),
  commerce: (
    <>
      <path d="M4.5 7h15l1.3 12.8A2 2 0 0 1 18.8 22H5.2a2 2 0 0 1-2-2.2L4.5 7Z" />
      <path d="M8.5 10V5.5a3.5 3.5 0 0 1 7 0V10" />
    </>
  ),
  mobile: (
    <>
      <rect x="5.5" y="2" width="13" height="20" rx="2.5" />
      <path d="M10.5 5h3M12 19h.01" />
    </>
  ),
  dashboard: (
    <>
      <rect x="3" y="3" width="7" height="10" rx="1.5" />
      <rect x="14" y="3" width="7" height="6" rx="1.5" />
      <rect x="3" y="17" width="7" height="4" rx="1.5" />
      <rect x="14" y="13" width="7" height="8" rx="1.5" />
    </>
  ),
  ai: (
    <>
      <path d="M12 5a3 3 0 0 0-6 0v.5a4 4 0 0 0-2.5 6.3 4.5 4.5 0 0 0 1 7.2 4 4 0 0 0 7.5-2V5Z" />
      <path d="M6 5.5A3 3 0 0 0 8 8m4 4a4 4 0 0 0-4 4m4-8h4V5m-4 7h7m-7 4h4v3" />
      <circle cx="16" cy="3.5" r="1.5" />
      <circle cx="20.5" cy="12" r="1.5" />
      <circle cx="16" cy="20.5" r="1.5" />
    </>
  ),
};

const services = [
  [
    "website",
    "Websites & digital presence",
    "Original designs, responsive development and managed hosting. Optional content management for businesses that publish frequently.",
  ],
  ["commerce", "E-commerce", "Product catalogues, storefronts, payments and order workflows."],
  ["mobile", "Mobile apps", "Thoughtfully designed iOS and Android experiences."],
  ["dashboard", "Business software", "Dashboards, internal tools, booking, CRM and custom integrations."],
  ["ai", "AI solutions", "Intelligent assistants, business automation and knowledge applications."],
] as const;
const steps = [
  ["Let's talk", "Share what your business does, the audience you want to reach and what you need."],
  [
    "Agree the right scope",
    "We'll discuss design direction, subscription, timelines and any separately priced features.",
  ],
  ["Build & launch", "We design, develop and prepare your technology for launch with your feedback."],
  ["Keep growing", "Continue receiving agreed care, and explore the next capabilities when you're ready."],
];
const benefits = [
  ["Made specifically for you.", "Customer-specific design, not a template with a new logo."],
  ["One technology partner.", "Design, development, hosting and scoped ongoing care."],
  ["Room to evolve.", "Add new capabilities through separately agreed upgrades as your business grows."],
];
const partnership = [
  ["Design & development", "Start with an agreed project tailored to your business."],
  ["Hosting & care", "Managed website hosting, SSL, maintenance and agreed support."],
  ["Evolution", "Discuss new capabilities and separately priced upgrades when you need them."],
];

function Comparison() {
  return (
    <section id="why-subscribe" className="section model">
      <div className="frame">
        <div className="model-head">
          <h2>
            Subscription isn&apos;t just
            <br />a payment plan.
            <br />
            <em>It&apos;s a different approach.</em>
          </h2>
          <p className="lead">
            When you&apos;re starting a business, your capital should go into building the business — not only
            its technology. SRIJN brings development and ongoing care into one managed relationship.
          </p>
        </div>
        <div className="model-comparison">
          <article className="model-side">
            <span className="model-caption">Traditional project</span>
            <div className="model-figure">
              ₹30,000<span>illustrative initial build</span>
            </div>
            <ul>
              <li>Initial development project</li>
              <li>Hosting and maintenance often separate</li>
              <li>New requirements typically quoted separately</li>
            </ul>
          </article>
          <article className="model-side model-srijn">
            <span className="model-caption">SRIJN subscription</span>
            <div className="model-figure">
              {money(basic.price)}
              <span>/month equivalent</span>
            </div>
            <p className="model-annual">
              {money(basic.price * 12)} prepaid for the first year, before launch offer
            </p>
            <ul>
              <li>Custom-designed basic website</li>
              <li>Managed hosting and scoped ongoing care</li>
              <li>Explore upgrades as your needs grow</li>
            </ul>
          </article>
        </div>
        <p className="model-note">
          Illustrative first-year entry-point comparison, not a like-for-like quotation. Actual scope and
          ongoing costs vary. GST and separately agreed charges are excluded.
        </p>
      </div>
    </section>
  );
}

function Identity() {
  return (
    <section id="unique-design" className="section">
      <div className="frame">
        <div className="statement">
          <h2>
            Technology that feels <em>like your business.</em>
          </h2>
          <p className="lead">
            SRIJN is how OUMATRA makes thoughtfully designed technology more accessible. Start with what you
            need today, and build further when the time is right.
          </p>
        </div>
        <div className="benefits">
          {benefits.map(([title, copy]) => (
            <div key={title} className="benefit">
              <h3>{title}</h3>
              <p>{copy}</p>
            </div>
          ))}
        </div>
        <div className="identity-exhibit">
          <div className="identity-copy">
            <h3>
              One foundation.
              <br />
              <em>Infinite expressions.</em>
            </h3>
            <p>
              We reuse engineering foundations — not the look of your business. Your brand, audience and goals
              shape the actual design.
            </p>
          </div>
          <div className="identity-art" aria-hidden="true">
            {["Editorial.", "Expressive.", "Understated."].map((label, i) => (
              <div key={label} className={"identity-sheet sheet-" + ["one", "two", "three"][i]}>
                <div className={i === 1 ? "sheet-circle" : "sheet-photo"} />
                <div className="sheet-label">{label}</div>
                <div className="sheet-lines" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <>
      <section className="section capabilities" id="services">
        <div className="frame">
          <div className="service-heading">
            <h2>
              What can we
              <br />
              create for you?
            </h2>
            <p className="lead">
              From your first online presence to the tools that help you run, serve and grow your business.
            </p>
          </div>
          <div className="services">
            {services.map(([icon, title, copy], i) => (
              <article className={i === 0 ? "service feature" : "service"} key={title}>
                <div>
                  <div className="service-symbol" aria-hidden="true">
                    <svg
                      width="28"
                      height="28"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      {serviceIcons[icon]}
                    </svg>
                  </div>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </div>
                {i === 0 && <strong>From {money(basic.price)}/month</strong>}
              </article>
            ))}
          </div>
          <p className="fine">
            Applications, e-commerce, AI, payment integrations and custom software are scoped and priced
            separately.
          </p>
        </div>
      </section>
      <section className="section partnership" id="partnership">
        <div className="frame partnership-inner">
          <div>
            <h2>
              We build it.
              <br />
              <em>We stay with you.</em>
            </h2>
            <p className="lead">
              The subscription is for an agreed scope of development and ongoing care, not access to a DIY
              website builder.
            </p>
          </div>
          <div className="partnership-list">
            {partnership.map(([title, copy]) => (
              <div key={title}>
                <h3>{title}</h3>
                <p>{copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function Portfolio() {
  return (
    <section className="section work" id="our-work">
      <div className="frame">
        <div className="service-heading">
          <h2>
            Real work.
            <br />
            <em>Different by design.</em>
          </h2>
          <p className="lead">
            A look at technology and digital experiences from OUMATRA&apos;s portfolio — not SRIJN
            subscription customers.
          </p>
        </div>
        <div className="work-grid">
          {work.map(({ name, description, href, screenshot }) => (
            <article key={name} className={"work-project " + name.split(" ")[0].toLowerCase()}>
              <div className="work-shot">
                <Image
                  alt={name + " website screenshot"}
                  src={screenshot}
                  width={1440}
                  height={900}
                  sizes="(max-width:700px) 90vw, 360px"
                />
              </div>
              <div className="work-info">
                <div>
                  <h3>{name}</h3>
                  <p>{description}</p>
                </div>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={"Explore " + name + " website"}
                >
                  Explore ↗
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Srijn() {
  return (
    <main id="main-content" tabIndex={-1} className="srijn">
      <Journey />
      <Comparison />
      <Identity />
      <Services />
      <Explorer />
      <Portfolio />
      <section id="how-it-works" className="section steps">
        <div className="frame">
          <h2>
            From our first conversation
            <br />
            <em>to your digital launch.</em>
          </h2>
          <div className="steps-grid">
            {steps.map(([title, copy], i) => (
              <article key={title}>
                <div className="step-icon">0{i + 1}</div>
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section id="faq" className="section">
        <div className="frame faq">
          <div>
            <h2>
              Good to <em>know.</em>
            </h2>
            <p className="lead">A few things to know before we start.</p>
          </div>
          <div>
            {faq.map(([question, answer]) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <section className="closing" id="contact">
        <div className="frame">
          <h2>
            Let&apos;s create something <em>worth building.</em>
          </h2>
          <p>Tell us about your business. We&apos;ll help you find the right starting point.</p>
          <a
            className="btn peach"
            href={whatsapp("Hi OUMATRA, I'd like to discuss my business and find the right SRIJN plan.")}
            target="_blank"
            rel="noopener noreferrer"
          >
            Talk to us on WhatsApp ↗
          </a>
        </div>
      </section>
    </main>
  );
}
