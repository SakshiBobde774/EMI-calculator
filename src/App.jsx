import { useState } from "react";
import "./App.css";

// This function calculates the EMI. P = principal, R = annual rate, N = months.
function calculateEmi(principal, annualRate, months) {
  const monthlyRate = annualRate / 12 / 100;

  // The standard formula does not work when the interest rate is zero,
  // so I divide the principal equally across all months.
  if (monthlyRate === 0) {
    return {
      emi: principal / months,
      totalInterest: 0,
      totalPayment: principal,
    };
  }

  // This is the standard reducing-balance EMI formula:
  // EMI = P * r * (1 + r)^n / ((1 + r)^n - 1)
  const power = Math.pow(1 + monthlyRate, months);
  const emi = (principal * monthlyRate * power) / (power - 1);
  const totalPayment = emi * months;

  return {
    emi: emi,
    totalInterest: totalPayment - principal,
    totalPayment: totalPayment,
  };
}

// This helper formats numbers in Indian currency style.
function formatMoney(value) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}

function App() {
  // I keep all three form values in one object
  // so they are easier to manage together.
  const [form, setForm] = useState({
    amount: "",
    rate: "",
    tenure: "",
  });

  // Each field has its own error message.
  const [errors, setErrors] = useState({});

  // The result stays null until the user calculates.
  const [result, setResult] = useState(null);

  function handleChange(event) {
    const { name, value } = event.target;

    // I copy the old values and update only the field that changed.
    setForm({
      ...form,
      [name]: value,
    });

    // Clear the old error for this field as soon as the user types again.
    setErrors({
      ...errors,
      [name]: "",
    });

    // Remove the old result because the inputs have changed.
    setResult(null);
  }

  // This function checks all three fields.
  // It returns an error message for invalid fields and an empty string otherwise.
  function validateForm() {
    const newErrors = {};

    const amount = Number(form.amount);
    const rate = Number(form.rate);
    const tenure = Number(form.tenure);

    if (form.amount === "") {
      newErrors.amount = "Loan amount is required.";
    } else if (amount < 10000) {
      newErrors.amount = "Amount must be at least 10,000.";
    } else if (amount > 10000000) {
      newErrors.amount = "Amount cannot exceed 1 crore.";
    }

    if (form.rate === "") {
      newErrors.rate = "Interest rate is required.";
    } else if (rate < 0.1) {
      newErrors.rate = "Rate must be at least 0.1%.";
    } else if (rate > 50) {
      newErrors.rate = "Rate cannot exceed 50%.";
    }

    if (form.tenure === "") {
      newErrors.tenure = "Tenure is required.";
    } else if (tenure < 1) {
      newErrors.tenure = "Tenure must be at least 1 month.";
    } else if (tenure > 360) {
      newErrors.tenure = "Tenure cannot exceed 360 months.";
    }

    return newErrors;
  }

  function handleSubmit(event) {
    event.preventDefault();

    const newErrors = validateForm();
    setErrors(newErrors);

    // I check every value in the errors object.
    // If any field has an error, I stop the calculation.
    const hasError = Object.values(newErrors).some(function (error) {
      return error !== "";
    });

    if (hasError) {
      setResult(null);
      return;
    }

    // Input values come from the form as strings, so I convert them to numbers.
    const answer = calculateEmi(
      Number(form.amount),
      Number(form.rate),
      Number(form.tenure)
    );

    setResult(answer);
  }

  function handleReset() {
    setForm({
      amount: "",
      rate: "",
      tenure: "",
    });
    setErrors({});
    setResult(null);
  }

  return (
    <div className="page">
      <div className="card">
        <h1>Loan EMI Calculator</h1>
        <p className="subtitle">
          Enter the loan amount, interest rate, and tenure to check your monthly EMI.
        </p>

        <form onSubmit={handleSubmit} noValidate>
          <div className="field">
            <label htmlFor="amount">Loan amount (₹)</label>
            <input
              id="amount"
              name="amount"
              type="number"
              placeholder="500000"
              value={form.amount}
              onChange={handleChange}
            />
            {errors.amount && <p className="error">{errors.amount}</p>}
          </div>

          <div className="field">
            <label htmlFor="rate">Annual interest rate (%)</label>
            <input
              id="rate"
              name="rate"
              type="number"
              step="0.01"
              placeholder="9.5"
              value={form.rate}
              onChange={handleChange}
            />
            {errors.rate && <p className="error">{errors.rate}</p>}
          </div>

          <div className="field">
            <label htmlFor="tenure">Tenure (months)</label>
            <input
              id="tenure"
              name="tenure"
              type="number"
              placeholder="60"
              value={form.tenure}
              onChange={handleChange}
            />
            {errors.tenure && <p className="error">{errors.tenure}</p>}
          </div>

          <div className="buttons">
            <button type="submit" className="calculate">
              Calculate EMI
            </button>
            <button type="button" className="reset" onClick={handleReset}>
              Reset
            </button>
          </div>
        </form>

        <div className="result">
          <h2>Result</h2>

          {result ? (
            <div>
              <div className="main-result">
                <span>Monthly EMI</span>
                <strong>{formatMoney(result.emi)}</strong>
              </div>

              <div className="row">
                <span>Principal</span>
                <span>{formatMoney(Number(form.amount))}</span>
              </div>
              <div className="row">
                <span>Total interest</span>
                <span>{formatMoney(result.totalInterest)}</span>
              </div>
              <div className="row">
                <span>Total payment</span>
                <span>{formatMoney(result.totalPayment)}</span>
              </div>
            </div>
          ) : (
            <p className="empty">
              Fill in the details and click Calculate EMI to see the result.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;