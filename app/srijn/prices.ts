export const terms = [
  { name: "Monthly", months: 1, premium: 30 },
  { name: "Quarterly", months: 3, premium: 20 },
  { name: "Half-yearly", months: 6, premium: 10 },
  { name: "Annual", months: 12, premium: 0 },
];
export const policy = {
  tax: 18,
  discount: 20,
  cohort: 25,
  extraRevision: 1200,
  capacity: 600,
  support: 1500,
  domain: 120,
  catalogue: 800,
  store: 2200,
  gateway: 2500,
};
export const plans = [
  {
    name: "Basic",
    price: 999,
    pages: 1,
    rounds: 1,
    visits: 5000,
    gb: 1,
    minutes: 15,
    features: [
      "Professional site designed for your business",
      "Responsive layout and basic SEO",
      "Email contact and WhatsApp links",
    ],
  },
  {
    name: "Business",
    price: 1699,
    pages: 5,
    rounds: 2,
    visits: 10000,
    gb: 2,
    minutes: 30,
    features: [
      "Everything in Basic",
      "Detailed service and business pages",
      "Agreed integrations and more time for updates",
    ],
  },
  {
    name: "Advanced",
    price: 2499,
    pages: 10,
    rounds: 2,
    visits: 20000,
    gb: 5,
    minutes: 45,
    features: [
      "Everything in Business",
      "Edit your own content and publish blog posts and announcements",
      "Additional features and support as agreed",
    ],
  },
];
export const kitItems = [
  "Logo creation",
  "Typography and colour palette",
  "Domain setup assistance",
  "Brand identity and guidelines",
  "Website content preparation",
  "Social media branding assets",
];
export const kits = [
  { name: "No kit", fee: 0, count: 0 },
  { name: "Essential", fee: 2999, count: 3 },
  { name: "Professional", fee: 5999, count: 6 },
];
export const base = {
  tier: 0,
  term: 3,
  shop: 0,
  payment: 0,
  bespoke: false,
  revision: 0,
  capacity: false,
  support: false,
  domain: false,
  kit: 0,
  items: [] as string[],
  extras: [] as string[],
};
export type Config = typeof base;
export const money = (n: number) =>
  "₹" +
  n.toLocaleString("en-IN", { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 });
const round = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100;
export function configure(current: Config, patch: Partial<Config>): Config {
  const c = { ...current, ...patch };
  if (patch.tier !== undefined && patch.tier !== 2) c.shop = 0;
  if (c.shop) c.tier = 2;
  if (c.shop !== 2) c.payment = 0;
  if (patch.kit !== undefined) c.items = kitItems.slice(0, kits[c.kit].count);
  c.items = kitItems.slice(0, kits[c.kit].count).filter((item) => c.items.includes(item));
  if (patch.items && !c.items.length) c.kit = 0;
  c.extras = Array.from(new Set(c.extras));
  return c;
}
export function estimate(input: Config) {
  const c = configure(input, {});
  const plan = plans[c.tier],
    term = terms[c.term],
    kit = kits[c.kit];
  const recurring: [string, number][] = [
    [plan.name + " website", round((plan.price * (100 + term.premium)) / 100)],
  ];
  const once: [string, number][] = [];
  const quotes = [...c.extras];
  const thirdParty: string[] = [];
  if (c.shop)
    recurring.push(
      c.shop === 1 ? ["Product catalogue", policy.catalogue] : ["Store including catalogue", policy.store],
    );
  if (c.capacity) recurring.push(["Extra infrastructure", policy.capacity]);
  if (c.support) recurring.push(["Additional support", policy.support]);
  if (c.domain) {
    recurring.push(["Domain management", policy.domain]);
    thirdParty.push("Domain registration and renewals");
  }
  if (c.payment === 1) {
    once.push(["Gateway setup", policy.gateway]);
    thirdParty.push("Provider and transaction fees");
  }
  if (c.payment === 2) {
    quotes.push("Custom checkout integration");
    thirdParty.push("Payment provider fees");
  }
  if (c.revision) once.push(["Extra design rounds", c.revision * policy.extraRevision]);
  if (c.kit) once.push([kit.name + " launch kit", kit.fee]);
  if (c.items.includes(kitItems[2]) && !c.domain)
    thirdParty.push("Registrar charges if registering a domain");
  if (c.bespoke) quotes.push("Advanced art direction and motion");
  const sum = (rows: [string, number][]) => rows.reduce((n, [, fee]) => n + fee, 0);
  const renewal = round(sum(recurring) * term.months);
  const savings = term.months === 12 ? round((plan.price * 12 * policy.discount) / 100) : 0;
  const subscription = round(renewal - savings);
  const upfront = round(subscription + sum(once));
  const tax = round((upfront * policy.tax) / 100);
  return {
    plan,
    term,
    kit,
    recurring,
    once,
    quotes,
    thirdParty,
    renewal,
    subscription,
    savings,
    oneTime: sum(once),
    monthly: round(subscription / term.months),
    upfront,
    tax,
    total: round(upfront + tax),
    renewalTotal: round(renewal + round((renewal * policy.tax) / 100)),
  };
}

export function whatsapp(text: string) {
  return "https://wa.me/919416085679?text=" + encodeURIComponent(text).replaceAll("'", "%27");
}

export const genericEnquiry = whatsapp(
  "Hi OUMATRA! I'm interested in SRIJN's subscription-based technology development services. I'd like to discuss my business requirements and available plans.",
);

export function planEnquiry(plan: (typeof plans)[number]) {
  return whatsapp(
    `Hi OUMATRA! I'm interested in the SRIJN ${plan.name} website subscription starting at ${money(plan.price)}/month. Could you please share more details about the launch offer and help me get started?`,
  );
}

export function kitEnquiry(kit: (typeof kits)[number]) {
  return whatsapp(
    `Hi OUMATRA! I'm interested in the SRIJN ${kit.name} Business Launch Kit (${money(kit.fee)} one-time). Could you please share the package details?`,
  );
}

export function estimateEnquiry(c: Config, e: ReturnType<typeof estimate>) {
  const extras = [...e.recurring.slice(1), ...e.once].map(([label]) => label);
  return whatsapp(
    [
      `Hi OUMATRA! I'd like to discuss SRIJN ${e.plan.name} (${e.term.name.toLowerCase()} prepaid).`,
      extras.length ? "Options: " + extras.join(", ") + "." : "",
      c.revision ? `Extra design rounds: ${c.revision}.` : "",
      c.kit ? "Kit items: " + c.items.join(", ") + "." : "",
      e.quotes.length ? "Please quote separately: " + e.quotes.join(", ") + "." : "",
      `Indicative estimate: ${money(e.monthly)}/month before GST${e.savings ? " with the first-year launch offer" : ""}, ${money(e.total)} upfront including estimated GST. Renewal: ${money(e.renewalTotal)} including estimated GST. Please confirm pricing.`,
    ]
      .filter(Boolean)
      .join(" "),
  );
}
