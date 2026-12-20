// Node oracle for compound-interest math. Run: node web/test.js
var E = require("./engine.js");
function ok(c, m) { if (!c) throw new Error("FAIL: " + m); }
function near(a, b, tol, m) { if (Math.abs(a - b) > tol) throw new Error("FAIL: " + m + " (" + a + " vs " + b + ")"); }

// Lump sum, no contributions: $10,000 at 7% monthly-compounded for 10y.
// FV = 10000*(1+0.07/12)^120 ~= 20096.61
near(E.futureValue(10000, 0, 7, 10), 20096.61, 1, "10k/7%/10y lump");

// grow() must agree with the closed form.
var g = E.grow(10000, 500, 7, 30);
near(g.future, E.futureValue(10000, 500, 7, 30), 0.5, "grow == futureValue (with contributions)");

// Contributed = principal + pmt*months; interest = future - contributed.
near(g.contributed, 10000 + 500 * 360, 0.01, "contributed = P + pmt*N");
near(g.interest, g.future - g.contributed, 0.5, "interest = future - contributed");
ok(g.future > 600000, "30y of $500/mo at 7% grows past $600k, got " + g.future);
ok(g.interest > g.contributed, "interest earned exceeds contributions over 30y");

// Schedule: one row per year, last row balance == future, interest grows over time.
ok(g.schedule.length === 30, "30 yearly rows, got " + g.schedule.length);
near(g.schedule[29].balance, g.future, 0.01, "last row balance == future");
ok(g.schedule[29].interest > g.schedule[0].interest, "annual interest grows as balance compounds");

// 0% rate: no interest, pure contributions.
var z = E.grow(1000, 100, 0, 5);
near(z.future, 1000 + 100 * 60, 0.01, "0% = principal + contributions");
near(z.interest, 0, 0.001, "0% earns no interest");

// Zero years: future == principal.
near(E.grow(5000, 200, 8, 0).future, 5000, 0.001, "0 years = principal");

console.log("compound-interest-calc tests ok (10k+$500/mo/7%/30y -> $" + g.future +
  ", contributed $" + g.contributed + ", interest $" + g.interest + ")");
