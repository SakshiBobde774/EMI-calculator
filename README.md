Loan EMI Calculator

A simple and responsive loan EMI calculator built with React and Vite. Enter the loan amount, annual interest rate, and tenure to calculate the monthly EMI, total interest, and total repayment amount.

Features

Loan amount, annual interest rate, and tenure inputs

Custom input validation with clear inline error messages

Monthly EMI calculation using the reducing-balance formula

Total interest and total payment breakdown

Indian currency formatting

Handles the zero-interest rate case

Responsive layout for desktop and mobile

Reset option to clear the form and results

Tech Stack
React 18

Vite

Plain CSS

JavaScript (ES6+)

How the EMI Is Calculated
The app uses the standard reducing-balance EMI formula:

text
EMI = P * r * (1 + r)^n / ((1 + r)^n - 1)

Where:

P = principal loan amount

r = monthly interest rate (annual rate / 12 / 100)

n = loan tenure in months

The total interest is calculated as:

text
Total Interest = (EMI * n) - P
If the annual interest rate is zero, the EMI is calculated as P / n.

Validation Rules
Field	Minimum	Maximum
Loan amount	₹10,000	₹1,00,00,000
Annual interest rate	0.1%	50%
Tenure	1 month	360 months
The form prevents calculation when any field is empty or outside the allowed range.

Getting Started
Prerequisites
Make sure Node.js and npm are installed.

Installation
bash
git clone https://github.com/SakshiBobde774/EMI-calculator.git
cd emi-calculator
npm install
Run Locally
bash
npm run dev
Open the local URL shown in the terminal.

Production Build
bash
npm run build
Project Structure
text

emi-calculator/

├── public/

├── src/

│   ├── App.jsx       # Form, validation, EMI logic, and result UI

│   ├── App.css       # Calculator layout and styles

│   ├── index.css     # Global styles

│   └── main.jsx      # React entry point

├── .gitignore

├── index.html

├── package.json

├── README.md

└── vite.config.js

Example

For a loan amount of ₹5,00,000 at 9.5% annual interest for 60 months:

Monthly EMI: approximately ₹10,501

Total interest: approximately ₹1,30,056

Total payment: approximately ₹6,30,056

Future Improvements
Add a monthly amortisation schedule

Add a principal-versus-interest chart

Allow tenure input in years

Add unit tests for the EMI calculation

Author
Sakshi Bobde

Frontend Developer
