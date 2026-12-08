import { useMemo, useState } from "react";
import { validateEmiInputs } from "./utils/validation.js";

const EMPTY = { amount: "", rate: "", tenure: "" };

const FIELDS = [
  {
    key: "amount",
    label: "Loan Amount (₹)",
    placeholder: "e.g. 500000",
    step: "1",
    min: "1",
  },
  {
    key: "rate",
    label: "Annual Interest Rate (%)",
    placeholder: "e.g. 8.5",
    step: "0.01",
    min: "0",
  },
  {
    key: "tenure",
    label: "Loan Tenure (months)",
    placeholder: "e.g. 60",
    step: "1",
    min: "1",
  },
];

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 2,
});

export default function EmiCalculator() {
  const [values, setValues] = useState(EMPTY);
  const [touched, setTouched] = useState({});

  const { isValid, errors } = useMemo(
    () => validateEmiInputs(values),
    [values],
  );

  const result = useMemo(() => {
    if (!isValid) return null;

    const P = Number(values.amount);
    const annualRate = Number(values.rate);
    const n = Number(values.tenure);

    const r = annualRate / 12 / 100;
    const factor = Math.pow(1 + r, n);
    const emi = r === 0 ? P / n : (P * r * factor) / (factor - 1);
    const totalPayment = emi * n;

    return {
      emi,
      totalInterest: totalPayment - P,
      totalPayment,
    };
  }, [values, isValid]);

  const onChange = (key) => (e) =>
    setValues((v) => ({ ...v, [key]: e.target.value }));

  const onBlur = (key) => () => setTouched((t) => ({ ...t, [key]: true }));

  const showError = (key) =>
    (touched[key] || values[key] !== "") && errors[key];

  const reset = () => {
    setValues(EMPTY);
    setTouched({});
  };

  return (
    <section className="emi-calculator">
      <h1>Loan EMI Calculator</h1>

      <form onSubmit={(e) => e.preventDefault()} noValidate>
        {FIELDS.map(({ key, label, placeholder, step, min }) => {
          const err = showError(key);
          return (
            <div className="field" key={key}>
              <label htmlFor={key}>{label}</label>
              <input
                id={key}
                type="number"
                inputMode="decimal"
                step={step}
                min={min}
                placeholder={placeholder}
                value={values[key]}
                onChange={onChange(key)}
                onBlur={onBlur(key)}
                aria-invalid={!!err}
                aria-describedby={err ? `${key}-error` : undefined}
              />
              {err && (
                <p id={`${key}-error`} className="error" role="alert">
                  {err}
                </p>
              )}
            </div>
          );
        })}
      </form>

      {result ? (
        <div className="results" aria-live="polite">
          <div className="result-item">
            <span>Monthly EMI</span>
            <strong>{inr.format(result.emi)}</strong>
          </div>
          <div className="result-item">
            <span>Total Interest</span>
            <strong>{inr.format(result.totalInterest)}</strong>
          </div>
          <div className="result-item muted">
            <span>Total Payment</span>
            <strong>{inr.format(result.totalPayment)}</strong>
          </div>
        </div>
      ) : (
        <p className="hint">
          Enter a valid amount, rate, and tenure to see your EMI.
        </p>
      )}

      <button type="button" className="reset" onClick={reset}>
        Reset
      </button>
    </section>
  );
}
