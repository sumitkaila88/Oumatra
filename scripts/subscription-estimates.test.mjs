import test from "node:test";
import assert from "node:assert/strict";
import {
  base,
  configure,
  estimate,
  plans,
  policy,
  kits,
  money,
  genericEnquiry,
  planEnquiry,
  kitEnquiry,
  estimateEnquiry,
} from "../app/srijn/prices.ts";

function message(href) {
  const url = new URL(href);
  assert.equal(url.origin + url.pathname, "https://wa.me/919416085679");
  assert.deepEqual([...url.searchParams.keys()], ["text"]);
  assert.doesNotMatch(href, /[ ₹']/);
  return url.searchParams.get("text");
}

test("Annual cards use the exact first year and renewal prices", () => {
  assert.equal(policy.cohort, 25);
  assert.equal(policy.discount, 20);
  assert.deepEqual(
    plans.map((p, tier) => {
      const e = estimate({ ...base, tier });
      return [p.name, p.price, money(e.monthly), money(e.subscription), e.renewal];
    }),
    [
      ["Basic", 999, "₹799.20", "₹9,590.40", 11988],
      ["Business", 1699, "₹1,359.20", "₹16,310.40", 20388],
      ["Advanced", 2499, "₹1,999.20", "₹23,990.40", 29988],
    ],
  );
});

test("All cycles apply the offer only to the annual website base, excluding modules and kits", () => {
  const paise = (n) => Math.round(n * 100);
  for (const [tier, price] of [999, 1699, 2499].entries()) {
    for (const [term, [months, percent]] of [
      [1, 130],
      [3, 120],
      [6, 110],
      [12, 100],
    ].entries()) {
      for (const [kit, fee] of [0, 2999, 5999].entries()) {
        for (let mask = 0; mask < 8; mask++) {
          const c = configure(base, {
            tier,
            term,
            kit,
            revision: 1,
            capacity: !!(mask & 1),
            support: !!(mask & 2),
            domain: !!(mask & 4),
          });
          const extras = (c.capacity ? 600 : 0) + (c.support ? 1500 : 0) + (c.domain ? 120 : 0);
          const cycle = (price * percent + extras * 100) * months;
          const saving = months === 12 ? price * 12 * 20 : 0;
          const first = cycle - saving + (fee + 1200) * 100;
          const e = estimate(c);
          assert.equal(paise(e.savings), saving);
          assert.equal(paise(e.upfront), first);
          assert.equal(paise(e.tax), Math.round((first * 18) / 100));
          assert.equal(paise(e.total), first + Math.round((first * 18) / 100));
          assert.equal(paise(e.renewal), cycle);
          assert.equal(paise(e.renewalTotal), cycle + Math.round((cycle * 18) / 100));
          assert.equal(paise(e.monthly) * months, cycle - saving);
        }
      }
    }
  }
});
test("Commerce and provider fees are handled separately", () => {
  const c = configure(base, { shop: 2, payment: 1, kit: 2 });
  const e = estimate(c);
  assert.equal(c.tier, 2);
  assert.equal(e.subscription, 50390.4);
  assert.equal(e.oneTime, 8499);
  assert.equal(e.renewal, 56388);
  assert(e.thirdParty.includes("Provider and transaction fees"));
  assert.equal(configure(c, { tier: 1 }).payment, 0);
  assert.equal(configure(c, { tier: 1 }).shop, 0);
  assert.equal(estimate(configure(c, { shop: 1 })).oneTime, 5999);
  assert.equal(configure(c, { items: [] }).kit, 0);
  assert.equal(estimate({ ...base, extras: ["AI", "AI"] }).total, estimate(base).total);
});

test("WhatsApp drafts preserve the requested wording, package and configured amounts", () => {
  assert.equal(
    message(genericEnquiry),
    "Hi OUMATRA! I'm interested in SRIJN's subscription-based technology development services. I'd like to discuss my business requirements and available plans.",
  );
  for (const p of plans)
    assert.equal(
      message(planEnquiry(p)),
      `Hi OUMATRA! I'm interested in the SRIJN ${p.name} website subscription starting at ${money(p.price)}/month. Could you please share more details about the launch offer and help me get started?`,
    );
  assert.deepEqual(
    kits.slice(1).map((k) => k.name),
    ["Essential", "Professional"],
  );
  for (const k of kits.slice(1)) assert(message(kitEnquiry(k)).includes(k.name + " Business Launch Kit"));
  const c = configure(base, { tier: 1, kit: 1, term: 1, extras: ["AI & automation"], capacity: true });
  const e = estimate(c);
  const draft = message(estimateEnquiry(c, e));
  for (const item of [
    "Business",
    "quarterly",
    "Essential",
    "Extra infrastructure",
    "AI & automation",
    money(e.total),
    money(e.monthly),
    money(e.renewalTotal),
  ])
    assert(draft.includes(item), item);
  assert(!draft.includes("launch offer"));
});
