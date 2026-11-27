const assert = require("assert");
const { calcSeveranceAndUnemployment } = require("./app.js");

// Case 1: 3 years 6 months, 60,000 wage, 45,800 insured, 0 dependents, 5 unused leave days
const r1 = calcSeveranceAndUnemployment(60000, 3, 6, 45800, 0, 5);
assert.strictEqual(r1.severanceMonths, 1.75);
assert.strictEqual(r1.severancePay, 105000);
assert.strictEqual(r1.unemploymentRatePct, 60);
assert.strictEqual(r1.monthlyUnemployment, 27480);
assert.strictEqual(r1.unusedLeavePay, 10000);
assert.strictEqual(r1.immediateTotal, 115000);
assert.strictEqual(r1.grandTotal6M, 115000 + 27480 * 6);

// Case 2: 15 years capped at 6 months max, 3 dependents capped at 80%, insured salary 80000 capped at 45800
const r2 = calcSeveranceAndUnemployment(80000, 15, 0, 80000, 3, 0);
assert.strictEqual(r2.severanceMonths, 6);
assert.strictEqual(r2.severancePay, 480000);
assert.strictEqual(r2.unemploymentRatePct, 80);
assert.strictEqual(r2.monthlyUnemployment, 36640);

// Case 3: 1 dependent => 70%
const r3 = calcSeveranceAndUnemployment(45000, 1, 0, 40000, 1, 0);
assert.strictEqual(r3.severanceMonths, 0.5);
assert.strictEqual(r3.severancePay, 22500);
assert.strictEqual(r3.unemploymentRatePct, 70);
assert.strictEqual(r3.monthlyUnemployment, 28000);

console.log("ALL_SEVERANCE_CALC_TESTS_PASSED");
