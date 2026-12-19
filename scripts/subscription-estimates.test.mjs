// Node 22.18+ supports direct TypeScript imports.
import assert from "node:assert/strict";
import test from "node:test";
import { base, configure, estimate } from "../app/technology-subscriptions/model.ts";
test("Annual founding discount ends after year one", () => {
  const first = estimate({ ...base, founding: true });
  assert.equal(first.subscription, 9590.4);
  assert.equal(first.monthly, 799.2);
  assert.equal(first.tax, 1726.27);
  assert.equal(first.total, 11316.67);
  assert.equal(first.renewal, 11988);
  assert.equal(first.renewalTotal, 14145.84);
  assert.equal(estimate(base).savings, 0);
});
test("All billing cycles, website tiers and optional allowances", () => {
  for (const [tier, rate] of [999, 1699, 2499].entries()) {
    for (const [term, [months, factor]] of [
      [1, 130],
      [3, 120],
      [6, 110],
      [12, 100],
    ].entries()) {
      for (let mask = 0; mask < 16; mask++) {
        const c = {
          ...base,
          tier,
          term,
          domain: !!(mask & 1),
          support: !!(mask & 2),
          capacity: !!(mask & 4),
          founding: !!(mask & 8),
        };
        const addon = (c.domain ? 120 : 0) + (c.support ? 1500 : 0) + (c.capacity ? 600 : 0);
        const result = estimate(c);
        assert.equal(Math.round(result.renewal * 100), (rate * factor + addon * 100) * months);
        assert.equal(
          Math.round(result.subscription * 100),
          (rate * (c.founding && term === 3 ? 80 : factor) + addon * 100) * months,
        );
      }
    }
  }
});
test("Commerce replaces catalogue, and switching to static clears incompatible services", () => {
  const c = configure(base, { shop: 2, payment: 1, founding: true, kit: 2, revision: 1 });
  const result = estimate(c);
  assert.equal(c.tier, 2);
  assert.equal(c.items.length, 6);
  assert.equal(result.recurring.length, 2);
  assert.equal(result.oneTime, 5999 + 2500 + 1200);
  assert.equal(result.subscription, 50390.4);
  assert.equal(result.renewal, 56388);
  assert.equal(configure(c, { shop: 1 }).payment, 0);
  assert.equal(configure(c, { tier: 0 }).shop, 0);
  assert.equal(configure(c, { tier: 1 }).payment, 0);
  assert.equal(configure(c, { term: 1 }).founding, false);
  assert.deepEqual(configure(c, { kit: 0 }).items, []);
});
test("Custom scope stays unpriced and duplicates are ignored", () => {
  const c = configure(base, { shop: 2, payment: 2, extras: ["CRM", "CRM"], bespoke: true });
  const result = estimate(c);
  assert.equal(result.quotes.length, 3);
  assert.equal(result.oneTime, 0);
  assert.equal(result.renewal, 56388);
  assert.equal(estimate({ ...base, shop: 1 }).renewal, 39588);
});
test("Removing every kit deliverable clears the fee", () => {
  const selected = configure(base, { kit: 1 });
  assert.equal(estimate(selected).oneTime, 2999);
  assert.equal(estimate(configure(selected, { items: [] })).oneTime, 0);
});
