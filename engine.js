// Compound interest / investment growth math. Pure functions, no deps.
// Monthly compounding, monthly contributions made at period end (ordinary annuity).
// FV = P*(1+i)^N + PMT * ((1+i)^N - 1) / i   (i = monthly rate, N = months; i=0 -> P + PMT*N)

function round2(x) { return Math.round((x + Number.EPSILON) * 100) / 100; }

// Grow principal P with monthly contribution pmt at annual rate apr(%) for `years`.
// Returns {future, contributed, interest, schedule:[{year, balance, contributed, interest}]}.
function grow(P, pmt, apr, years) {
  P = P || 0; pmt = pmt || 0;
  var N = Math.round(years * 12);
  if (N <= 0) return { future: round2(P), contributed: round2(P), interest: 0, schedule: [] };
  var i = apr / 100 / 12;
  var bal = P, contributed = P, interestTotal = 0, sched = [];
  var yrInt = 0, yrCon = 0;
  for (var m = 1; m <= N; m++) {
    var gain = bal * i;
    bal += gain + pmt;
    contributed += pmt;
    interestTotal += gain;
    yrInt += gain; yrCon += pmt;
    if (m % 12 === 0 || m === N) {
      sched.push({ year: Math.ceil(m / 12), balance: round2(bal), contributed: round2(yrCon), interest: round2(yrInt) });
      yrInt = 0; yrCon = 0;
    }
  }
  return { future: round2(bal), contributed: round2(contributed), interest: round2(interestTotal), schedule: sched };
}

// Closed-form future value, for cross-checking grow().
function futureValue(P, pmt, apr, years) {
  var N = Math.round(years * 12), i = apr / 100 / 12;
  if (i === 0) return round2((P || 0) + (pmt || 0) * N);
  var f = Math.pow(1 + i, N);
  return round2((P || 0) * f + (pmt || 0) * (f - 1) / i);
}

var API = { round2: round2, grow: grow, futureValue: futureValue };
if (typeof module !== "undefined" && module.exports) module.exports = API;
if (typeof window !== "undefined") window.ENGINE = API;
