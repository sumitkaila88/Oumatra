import test from "node:test";
import assert from "node:assert/strict";
import { entry, founding, kits, rupees } from "../app/srijn/prices.ts";

test("Monthly equivalents agree with the 12-month prepayment to the paise", () => {
  for (const plan of [entry, founding]) {
    assert.equal(Math.round(plan.monthly * 100) * 12, Math.round(plan.annual * 100));
  }
  assert.equal(entry.annual, 11988);
  assert.equal(founding.discount, 20);
  assert.equal(founding.customers, 25);
  assert.equal(entry.annual * (100 - founding.discount), Math.round(founding.annual * 100));
});

test("The website shows the exact first-year cost and regular renewal", () => {
  assert.deepEqual([entry.monthly, entry.annual, founding.monthly, founding.annual].map(rupees), [
    "₹999",
    "₹11,988",
    "₹799.20",
    "₹9,590.40",
  ]);
});

test("Optional one-time launch kit prices stay separate", () => {
  assert.deepEqual(
    kits.map(([, price]) => price),
    [2999, 5999, 9999],
  );
});
