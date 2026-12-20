import test from "node:test";
import assert from "node:assert/strict";
import { initial, estimate, plans, kits, capabilities, domains, money } from "../app/srijn/prices.ts";

function message(result) {
  const url = new URL(result.href);
  assert.equal(url.origin + url.pathname, "https://wa.me/919416085679");
  assert.deepEqual([...url.searchParams.keys()], ["text"]);
  return url.searchParams.get("text");
}
test("Annual pricing and monthly equivalents match approved amounts", () => {
  assert.deepEqual(
    plans.map((p) => [p.name, p.price, p.launch, p.launch * 12]),
    [
      ["Basic", 999, 799, 9588],
      ["Business", 1699, 1359, 16308],
      ["Advanced", 2499, 1999, 23988],
    ],
  );
  assert.deepEqual(
    kits.map((k) => k.price),
    [2999, 5999],
  );
});
test("Only the website is discounted, quotes and GST excluded from priced items", () => {
  for (const plan of plans)
    for (const offer of [true, false])
      for (const kit of [null, ...kits])
        for (const domain of domains) {
          const e = estimate({
            ...initial,
            plan: plan.name,
            kit: kit?.name ?? "",
            offer,
            domain,
            business: "Retail & services",
            extras: capabilities,
          });
          const monthly = offer ? plan.launch : plan.price;
          assert.equal(e.total, money(monthly * 12 + (kit?.price ?? 0)));
          assert.equal(e.annual - e.savings + e.fee, monthly * 12 + (kit?.price ?? 0));
          assert.equal(e.includesCMS, plan.name === "Advanced");
          assert.equal(e.quotes.length, capabilities.length + Number(domain !== domains[0]));
          const text = message(e);
          for (const term of [
            domain,
            plan.name,
            kit?.name ?? "",
            money(monthly),
            e.total,
            "before GST",
            "Retail & services",
            ...e.quotes,
          ])
            assert.ok(text.includes(term), term);
          assert.equal(text.includes("launch offer"), offer);
        }
});
test("Custom work requires a quote even with a paid kit", () => {
  const custom = { ...initial, plan: "Custom" };
  const e = estimate(custom);
  assert.equal(e.total, "Request a quote");
  assert.equal(e.savings, 0);
  assert.ok(!message(e).includes("₹"));
  const withKit = estimate({ ...custom, kit: "Professional" });
  assert.equal(withKit.total, "₹5,999");
  assert.match(message(withKit), /Custom project scope/);
  assert.ok(!message(withKit).includes("launch offer"));
});
