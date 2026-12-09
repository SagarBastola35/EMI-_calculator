# Loan EMI Calculator

A small React + Vite component that calculates monthly EMI, total interest,
and total payment for a loan using the standard reducing-balance formula.

## Features

- Inputs: loan amount, annual interest rate, tenure (months)
- Inline validation with accessible error messages
- Outputs: monthly EMI, total interest, total payment (₹, en-IN format)
- Reset button
- Zero runtime dependencies beyond React

## Formula

EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)

where:
- P = principal loan amount
- r = annual rate / 12 / 100 (monthly rate)
- n = tenure in months

Total Interest = (EMI × n) − P

Handles r = 0 (interest-free) as a special case: EMI = P / n.

## Validation rules

| Field   | Required | Constraint                    |
|---------|----------|-------------------------------|
| Amount  | Yes      | > 0, ≤ ₹10 crore              |
| Rate    | Yes      | ≥ 0, ≤ 50% p.a.               |
| Tenure  | Yes      | whole number, 1–360 months    |

Errors appear on blur or once the field is non-empty.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
Vercel deployed link:- https://emi-calculator-vrnh.vercel.app
