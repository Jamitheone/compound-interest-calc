# Compound Interest Calculator

A fast, free compound interest calculator that runs entirely in your browser. No account, no tracking, works offline.

**[Open it live](https://jamitheone.github.io/compound-interest-calc/)** — add it to your home screen to install.

- Future value of an investment with a starting amount and monthly contributions.
- How much of the end total is your own money versus interest earned.
- Year-by-year growth breakdown.

Enter a starting amount, a monthly contribution, an annual return, and a number of years. Everything recalculates as you type and is saved on your device for next time.

## How it works

Monthly compounding with monthly contributions, in [`engine.js`](engine.js):

```
FV = P*(1 + i)^N + PMT * ((1 + i)^N - 1) / i
```

where `P` is the starting amount, `PMT` the monthly contribution, `i` the monthly rate (annual return / 12), and `N` the number of months. No dependencies, plain JavaScript.

Run the math checks:

```bash
node test.js
```

## Note

Assumes a constant annual return compounded monthly. Real markets vary year to year, and this does not account for inflation, fees, or taxes. For planning, not financial advice.

## License

MIT
