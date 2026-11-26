# SpendWise — JavaScript Foundation (Week 6)

## What SpendWise does
SpendWise is a personal budgeting dashboard. This week's JavaScript foundation collects a monthly budget and the user's total expenses, calculates the remaining balance, updates the dashboard summary, and prints a clearly labelled report in the browser console.

## Project files
- **`index.html`** — contains the SpendWise dashboard layout and the summary elements that JavaScript updates. It links `style.css` and loads `script.js` using the `defer` attribute.
- **`style.css`** — contains the dashboard's visual design, layout, colors, and responsive styling.
- **`script.js`** — contains the application variables, prompt-based input, validation, calculation and display functions.
- **`README.md`** — explains the project and how to run and test it.

## JavaScript concepts implemented

### 1. Variables and data types
- `const currency` stores the currency label (`"KSh"`) as a string that does not need reassignment.
- `let monthlyBudget`, `totalExpenses`, and `remainingBalance` store monetary values as numbers. They use `let` because their values change after user input and calculation.
- `null` is used to represent a cancelled prompt.
- `getMoneyInput` uses a string from `prompt`, converts it to a number with `Number()`, and checks it with `Number.isFinite()`.

### 2. Collecting user input
When the page loads, `startSpendWise()` asks for:
1. The monthly budget.
2. Total expenses so far.

The prompts include sample defaults matching the dashboard. The user can replace those values. Invalid or negative input is rejected and the prompt is shown again. Choosing Cancel safely stops the setup.

### 3. Budget calculations
`calculateRemainingBalance(budget, expenses)` subtracts total expenses from the monthly budget:

`remaining balance = monthly budget - total expenses`

The result can be positive (still within budget), zero (exactly used), or negative (over budget).

### 4. Reusable functions
- `getMoneyInput()` collects and validates a monetary value.
- `calculateRemainingBalance()` performs the budget calculation.
- `formatCurrency()` formats amounts as Kenyan shillings.
- `displayBudgetSummary()` updates the dashboard and prints the report.
- `startSpendWise()` coordinates the input and calculation workflow.

### 5. Displaying results
Open the browser Developer Tools and select **Console** to see the labelled monthly budget, total expenses, remaining balance, and budget status. The three summary figures on the dashboard are also updated.

## How to run and test
1. Extract the ZIP archive into a folder.
2. Keep `index.html`, `style.css`, and `script.js` together in the same folder.
3. Open `index.html` in a modern browser (Chrome, Firefox, or Edge).
4. Enter a monthly budget and total expenses when prompted.
5. Open Developer Tools (`F12` or `Ctrl + Shift + I`) and select **Console** to inspect the results.
6. Test different values, including expenses equal to the budget and expenses greater than the budget. Try invalid text, negative numbers, and Cancel to verify input validation.

## Example calculation
If the monthly budget is KSh 80,000 and total expenses are KSh 35,750:

`KSh 80,000 - KSh 35,750 = KSh 44,250 remaining`

## Scope
This assignment focuses on JavaScript fundamentals. It uses prompt-based input and static dashboard content; it does not yet save data permanently or manage individual expense records.
