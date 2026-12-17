export const tiers = ["Starter", "Business", "Growth"] as const;
export type Tier = (typeof tiers)[number];
export const plans = {
  Starter: { price: 999, pages: 3, changes: 1 },
  Business: { price: 1999, pages: 10, changes: 3 },
  Growth: { price: 3999, pages: 20, changes: 5 },
};
export const common = [
  "Managed hosting",
  "SSL",
  "Custom domain connection",
  "Responsive design",
  "Basic SEO",
  "Maintenance",
];
export const options = {
  store: { name: "E-commerce", price: 2999 },
  mobile: { name: "Mobile application", price: 4999 },
  booking: { name: "Appointment booking", price: null },
  dashboard: { name: "Business dashboard", price: 7999 },
  chatbot: { name: "AI chatbot", price: 2999 },
  custom: { name: "Additional development", price: null },
};
export type Capability = keyof typeof options;
export const capabilities = Object.keys(options) as Capability[];
export const money = (n: number) => "₹" + n.toLocaleString("en-IN", { maximumFractionDigits: 2 });
export const annualPrice = (tier: Tier) => Math.round(plans[tier].price * 12 * 90) / 100;

export function estimate(tier: Tier, selected: Capability[]) {
  const included = [...common];
  if (tier !== "Starter") included.push("Content management", "Analytics dashboard");
  if (tier === "Growth") included.push("Standard booking integration support");
  let extra = 0;
  const quotes: string[] = [];
  for (const key of new Set(selected)) {
    if (key === "booking" && tier === "Growth") continue;
    const { name, price } = options[key];
    if (price === null) quotes.push(name);
    else extra += price;
  }
  return { monthly: plans[tier].price + extra, annual: annualPrice(tier) + extra * 12, quotes, included };
}

type Example = { industry: string; name: string; idea: string; tier: Tier; extras: Capability[] };
export const examples: Example[] = [
  {
    industry: "Clinics and healthcare professionals",
    name: "Fernfield Clinic",
    idea: "List practitioners, offer appointment slots and manage follow-ups in one place.",
    tier: "Growth",
    extras: ["booking", "dashboard"],
  },
  {
    industry: "Hotels and resorts",
    name: "Cedar Cove Lodge",
    idea: "Show rooms, handle booking enquiries and answer questions about check-in.",
    tier: "Growth",
    extras: ["booking", "chatbot"],
  },
  {
    industry: "Restaurants and cafés",
    name: "Pepper & Pear",
    idea: "Publish a seasonal menu and accept takeaway orders online.",
    tier: "Business",
    extras: ["store"],
  },
  {
    industry: "Retail and home-based businesses",
    name: "Threadleaf Studio",
    idea: "Sell handmade goods through a catalogue with payments and order tracking.",
    tier: "Starter",
    extras: ["store"],
  },
  {
    industry: "Real estate professionals",
    name: "Elm Lane Realty",
    idea: "Publish listings, book viewings and track enquiries across properties.",
    tier: "Growth",
    extras: ["booking", "dashboard"],
  },
  {
    industry: "Schools and coaching institutes",
    name: "Orbit Learning House",
    idea: "Share course details and give families a mobile app for class updates.",
    tier: "Business",
    extras: ["mobile"],
  },
  {
    industry: "Consultants and freelancers",
    name: "Oakwell Advisory",
    idea: "Launch a portfolio with a services page and a way to get in touch.",
    tier: "Starter",
    extras: [],
  },
  {
    industry: "Startups and growing businesses",
    name: "Northline Works",
    idea: "Track leads and connect internal workflows to an existing operations system.",
    tier: "Business",
    extras: ["dashboard", "custom"],
  },
];
