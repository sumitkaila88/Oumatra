// Run with Node 22.18+ using node --test scripts/subscription-estimates.test.mjs
import assert from "node:assert/strict";
import test from "node:test";
import { estimate } from "../app/technology-subscriptions/model.ts";

const extras = ["store", "mobile", "booking", "dashboard", "chatbot", "custom"];
const prices = [2999, 4999, 0, 7999, 2999, 0];

for (const [tier, base] of Object.entries({ Starter: 999, Business: 1999, Growth: 3999 })) {
  test(tier + " estimates every capability combination without duplicate charges", () => {
    for (let mask = 0; mask < 64; mask++) {
      const keys = extras.filter((_, i) => mask & (1 << i));
      const extra = keys.reduce((sum, key) => sum + prices[extras.indexOf(key)], 0);
      const result = estimate(tier, keys);
      assert.equal(result.monthly, base + extra);
      assert.equal(Math.round(result.annual * 100), base * 1080 + extra * 1200);
      assert.equal(result.quotes.includes("Appointment booking"), keys.includes("booking") && tier !== "Growth");
      assert.equal(result.quotes.includes("Additional development"), keys.includes("custom"));
      assert.deepEqual(estimate(tier, [...keys, ...keys]), result);
    }
  });
}
