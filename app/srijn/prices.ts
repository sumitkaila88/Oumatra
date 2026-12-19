// Published amounts only. Other scopes and billing periods are discussed individually.
export const entry = { monthly: 999, annual: 11988 };
export const founding = { monthly: 799.2, annual: 9590.4, discount: 20, customers: 25 };
export const kits = [
  ["Essential", 2999, "Logo, colours and typography, plus help registering your domain."],
  ["Professional", 5999, "Essential plus brand guidelines, website copy and social media artwork."],
  [
    "Premium",
    9999,
    "Professional plus custom visuals, business email setup and help with business listings.",
  ],
] as const;

export function rupees(amount: number) {
  return (
    "₹" +
    amount.toLocaleString("en-IN", {
      minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
      maximumFractionDigits: 2,
    })
  );
}
