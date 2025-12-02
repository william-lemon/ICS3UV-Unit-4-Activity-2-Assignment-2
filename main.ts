/**
 * @author William
 * @version 1.0.0
 * @date 2025-11-25
 * @fileoverview Calculate how many years it takes for a bank account to reach a target amount using annual interest.
 */

// INPUT: starting bank account amount
const startingAmount: number = Number(prompt("Enter the starting bank account amount: "));

// INPUT: yearly interest rate (percentage)
const interestRatePercent: number = Number(prompt("Enter the yearly interest rate (as a percentage): "));
const interestRate: number = interestRatePercent / 100;

// INPUT: required amount for post-secondary education
const requiredAmount: number = Number(prompt("Enter the amount needed for post-secondary education: "));

let currentAmount: number = startingAmount;
let years: number = 0;

// PROCESS: calculate the number of years (no while loop)
for (; ;) {
  if (currentAmount >= requiredAmount) {
    break; // target reached
  }

  currentAmount += currentAmount * interestRate;
  years++;
}

// OUTPUT
console.log(
  `It will take ${years} years for the starting bank account to reach the required amount for post-secondary education.`
);

console.log("\nDone.");
