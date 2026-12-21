import { serviceName, siteConfig } from "@/lib/site";
import { kits, money, plans } from "./prices";

const home = siteConfig.url + "/";
const url = home + "srijn";
const provider = { "@id": home + "#organization" };
const service = { "@id": url + "#service" };
const breadcrumb = { "@id": url + "#breadcrumb" };
const basic = plans[0];

export const title = `Website Development from ${money(basic.price)}/month in India | ${serviceName} by ${siteConfig.name}`;
export const description = `Custom website design for small businesses in India. Basic costs ${money(basic.price * 12)} prepaid annually, or ${money(basic.launch * 12)} for eligible first-year customers. GST extra.`;

// The amount due is the annual prepayment. Monthly equivalents are explanatory only.
const websiteOffers = plans.flatMap((plan) =>
  [false, true].map((launch) => {
    const monthly = launch ? plan.launch : plan.price;
    const price = monthly * 12;
    return {
      "@type": "Offer",
      name: `${serviceName} ${plan.name} website — ${launch ? "first-year launch offer" : "regular annual plan"}`,
      url: url + "#pricing",
      seller: provider,
      priceCurrency: "INR",
      price,
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        priceCurrency: "INR",
        price,
        billingDuration: "P12M",
      },
      description: [
        `Indicative ${money(monthly)}/month equivalent, prepaid for 12 months. GST, third-party fees and additional work are extra.`,
        launch &&
          "Eligible customers only. First year at 20% off with the monthly equivalent rounded down to whole rupees. Renewal at the applicable regular price.",
        plan.features.join(". "),
      ]
        .filter(Boolean)
        .join(" "),
    };
  }),
);

export function SrijnSchema({ faq }: { faq: [string, string, unknown?][] }) {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        ...provider,
        "@type": "Organization",
        name: siteConfig.name,
        url: home,
        logo: home + "brand/logo/oumatra-logo-horizontal.svg",
        email: siteConfig.contactEmail,
      },
      {
        "@type": "WebPage",
        "@id": url + "#webpage",
        url,
        name: title,
        description,
        inLanguage: "en-IN",
        mainEntity: service,
        publisher: provider,
        breadcrumb,
        hasPart: faq.map(([name, text]) => ({
          "@type": "Question",
          name,
          acceptedAnswer: { "@type": "Answer", text },
        })),
      },
      {
        ...breadcrumb,
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: siteConfig.name, item: home },
          { "@type": "ListItem", position: 2, name: serviceName, item: url },
        ],
      },
      {
        ...service,
        "@type": "Service",
        name: serviceName,
        url,
        provider,
        areaServed: { "@type": "Country", name: "India" },
        serviceType: [
          "Custom website development",
          "E-commerce development",
          "Mobile app development",
          "Business software",
          "AI solutions",
        ],
        description:
          "OUMATRA designs, builds and maintains custom websites by subscription. E-commerce, mobile apps, business software and AI solutions are quoted separately.",
        offers: websiteOffers,
      },
      ...kits.map((kit) => ({
        "@type": "Service",
        name: `Business Launch Kit — ${kit.name}`,
        provider,
        isRelatedTo: service,
        description: "Optional one-time service. " + kit.features.join(". "),
        offers: { "@type": "Offer", priceCurrency: "INR", price: kit.price, url: url + "#launch-kit" },
      })),
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }}
    />
  );
}
