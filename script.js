/*
 * SpendWise — JavaScript Foundation (Week 6)
 * Collects a monthly budget and total expenses, calculates the remaining
 * balance with reusable functions, updates the dashboard, and logs results.
 */

"use strict";

// Application data: numeric values are stored as numbers (KES).
const currency = "KSh";
let monthlyBudget = 0;
let totalExpenses = 0;
let remainingBalance = 0;

/**
 * Ask the user for a valid, non-negative monetary amount.
 * Returns null when the user chooses Cancel.
 */
function getMoneyInput(message, defaultValue) {
  while (true) {
    const response = window.prompt(message, String(defaultValue));

    if (response === null) {
      return null;
    }

    const amount = Number(response.trim());

    if (response.trim() !== "" && Number.isFinite(amount) && amount >= 0) {
      return amount;
    }

    window.alert("Please enter a valid number that is zero or greater.");
  }
}

/**
 * Calculate the amount left after expenses have been deducted.
 * @param {number} budget - The user's total monthly budget.
 * @param {number} expenses - The user's total expenses.
 * @returns {number} The remaining balance (may be negative if over budget).
 */
function calculateRemainingBalance(budget, expenses) {
  return budget - expenses;
}

/** Format a numeric amount as Kenyan shillings. */
function formatCurrency(amount) {
  return `${currency} ${amount.toLocaleString("en-KE", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })}`;
}

/**
 * Display the calculated values in the browser console and on the dashboard.
 */
function displayBudgetSummary() {
  remainingBalance = calculateRemainingBalance(monthlyBudget, totalExpenses);

  console.group("SpendWise — Monthly Budget Summary");
  console.log("Monthly budget:", formatCurrency(monthlyBudget));
  console.log("Total expenses:", formatCurrency(totalExpenses));
  console.log("Remaining balance:", formatCurrency(remainingBalance));

  if (remainingBalance < 0) {
    console.warn("Budget status: Over budget by", formatCurrency(Math.abs(remainingBalance)));
  } else {
    console.log("Budget status: Within budget");
  }
  console.groupEnd();

  const budgetElement = document.getElementById("monthly-budget-value");
  const expensesElement = document.getElementById("total-expenses-value");
  const remainingElement = document.getElementById("remaining-balance-value");
  const statusElement = document.getElementById("budget-status");

  if (budgetElement) budgetElement.textContent = formatCurrency(monthlyBudget);
  if (expensesElement) expensesElement.textContent = formatCurrency(totalExpenses);
  if (remainingElement) remainingElement.textContent = formatCurrency(remainingBalance);

  if (statusElement) {
    statusElement.textContent = remainingBalance < 0
      ? `Over budget by ${formatCurrency(Math.abs(remainingBalance))}`
      : "Available to spend";
  }
}

/**
 * Run the input and calculation workflow.
 * Defaults match the sample figures shown in the original dashboard.
 */
function startSpendWise() {
  const enteredBudget = getMoneyInput(
    "Enter your monthly budget in KSh:",
    80000
  );

  if (enteredBudget === null) {
    console.info("SpendWise setup cancelled. No values were changed.");
    return;
  }

  const enteredExpenses = getMoneyInput(
    "Enter your total expenses so far in KSh:",
    35750
  );

  if (enteredExpenses === null) {
    console.info("SpendWise setup cancelled. No values were changed.");
    return;
  }

  monthlyBudget = enteredBudget;
  totalExpenses = enteredExpenses;

  displayBudgetSummary();
}

// Start after the HTML document has been parsed (script is loaded with defer).
startSpendWise();
