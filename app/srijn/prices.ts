export const plans = [
  {
    name: "Basic",
    price: 999,
    launch: 799,
    description: "Your first distinctive online presence.",
    features: [
      "Customer-specific website design",
      "Mobile-responsive development",
      "Managed hosting and SSL",
      "Existing domain connection",
      "Basic SEO and scoped care",
    ],
  },
  {
    name: "Business",
    price: 1699,
    launch: 1359,
    description: "A richer presence for growing businesses.",
    features: [
      "Everything in Basic",
      "Expanded website content and capabilities",
      "Additional business information",
      "Scoped content updates and support",
    ],
  },
  {
    name: "Advanced",
    price: 2499,
    launch: 1999,
    description: "For businesses that need frequent updates.",
    features: [
      "Everything in Business",
      "Content management where appropriate",
      "Self-managed content updates",
      "Expanded agreed support scope",
    ],
  },
] as const;

export const kits = [
  {
    name: "Essential",
    price: 2999,
    features: ["Logo concept", "Colour palette", "Typography direction", "Domain setup guidance"],
  },
  {
    name: "Professional",
    price: 5999,
    features: ["Essential package", "Brand guidelines", "Website copy direction", "Social profile assets"],
  },
] as const;
export const capabilities = [
  "Content management (CMS)",
  "Online store / catalogue",
  "Payment gateway",
  "Bookings / appointments",
  "Mobile app",
  "Business software",
  "AI / automation",
  "WhatsApp / integrations",
];
export const domains = ["I already own a domain", "I need help registering a domain", "Not sure yet"];
export const money = (amount: number) => "₹" + amount.toLocaleString("en-IN");
export const whatsapp = (text: string) =>
  "https://wa.me/919416085679?text=" + encodeURIComponent(text).replaceAll("'", "%27");

export type Selection = {
  plan: string;
  kit: string;
  offer: boolean;
  business: string;
  domain: string;
  extras: string[];
};
export const initial: Selection = {
  plan: plans[0].name,
  kit: "",
  offer: true,
  business: "",
  domain: domains[0],
  extras: [],
};
export function estimate(selection: Selection) {
  const { offer, domain, business, extras } = selection;
  const plan = plans.find((p) => p.name === selection.plan);
  const kit = kits.find((k) => k.name === selection.kit);
  const annual = plan ? plan.price * 12 : 0;
  const monthly = plan ? (offer ? plan.launch : plan.price) : 0;
  const savings = annual - monthly * 12;
  const fee = kit?.price ?? 0;
  const total = plan || kit ? money(monthly * 12 + fee) : "Request a quote";
  const includesCMS = plan?.name === "Advanced" && extras.includes(capabilities[0]);
  const quotes = extras.map((extra) =>
    includesCMS && extra === capabilities[0]
      ? "Any CMS requirements beyond the agreed Advanced scope"
      : extra,
  );
  if (!plan) quotes.unshift("Custom project scope");
  if (domain === domains[1]) quotes.push("Domain registration or renewal");
  if (domain === domains[2]) quotes.push("Confirm domain requirements");
  const href = whatsapp(
    [
      "Hi OUMATRA, I'm interested in SRIJN and " +
        (plan ? "the " + plan.name + " website subscription." : "a custom technology project."),
      business && "Business type: " + business + ".",
      plan &&
        money(monthly) +
          "/month equivalent, prepaid for 12 months" +
          (savings ? " with the first-year launch offer" : "") +
          ".",
      kit && "Business Launch Kit: " + kit.name + " (" + money(fee) + " once).",
      "Domain: " + domain + ".",
      quotes.length ? "Additional scope to discuss: " + quotes.join(", ") + "." : "",
      plan || kit
        ? "Indicative subtotal for priced items: " + total + " before GST."
        : "Please provide an indicative quote.",
      "Can we discuss the scope?",
    ]
      .filter(Boolean)
      .join(" "),
  );
  return { annual, savings, fee, total, includesCMS, quotes, href };
}
