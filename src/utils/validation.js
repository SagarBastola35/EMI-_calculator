const MAX_AMOUNT = 100_000_000; // ₹10 crore
const MAX_RATE = 50; // % p.a.
const MAX_TENURE = 360; // months (30 years)

export function validateEmiInputs({ amount, rate, tenure }) {
  const errors = {};

  const a = Number(amount);
  const r = Number(rate);
  const n = Number(tenure);

  // Amount
  if (amount === "") {
    errors.amount = "Loan amount is required.";
  } else if (!Number.isFinite(a) || a <= 0) {
    errors.amount = "Enter a positive loan amount.";
  } else if (a > MAX_AMOUNT) {
    errors.amount = "Amount too large. Max ₹10 crore.";
  }

  // Rate
  if (rate === "") {
    errors.rate = "Interest rate is required.";
  } else if (!Number.isFinite(r) || r < 0) {
    errors.rate = "Enter a valid non-negative rate.";
  } else if (r > MAX_RATE) {
    errors.rate = "Rate too high. Max 50% p.a.";
  }

  // Tenure
  if (tenure === "") {
    errors.tenure = "Tenure is required.";
  } else if (!Number.isInteger(n) || n <= 0) {
    errors.tenure = "Tenure must be a whole number of months.";
  } else if (n > MAX_TENURE) {
    errors.tenure = "Max 360 months (30 years).";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
