// Variables
// let - variable that can be reassigned
let firstName = "John";
firstName = "Jane";
console.log(firstName);
// const - constant variable that cannot be reassigned
const lastName = "Bethel";
console.log(lastName);

// naming conventions
// camelCase - first word lowercase, subsequent words capitalized
// snake_case - words separated by underscores
// PascalCase - first letter of each word capitalized

// Error is Javscript
// SyntaxError - occurs when there is a syntax error in the code
// ReferenceError - occurs when a variable is not defined
// TypeError - occurs when a value is not of the expected type

// Data Types
// String - a sequence of characters embeded in quotes
let name = "John Doe";
// Number - a numeric value - integer -1, 0, 1 or floating point 9.084
let age = 25;
let height = 5.9;
// Boolean - a value that is either true - 1 or false - 0
let isStudent = true;
let isEmployed = false;
// Null - a value that represents the absence of any value
// let accountBalance = null;
// Undefined - a value that represents an uninitialized variable
let address;

let number1 = 10;
let number2 = 20;
console.log("Number 1:", number1, "Number 2:", number2);

// Operators
// Arithmetic Operators - used to perform mathematical operations
let sum = number1 + number2; // addition
console.log("Sum:", sum);
let difference = number1 - number2; // subtraction
console.log("Difference:", difference);
let product = number1 * number2; // multiplication
console.log("Product:", product);
let quotient = number1 / number2; // division
console.log("Quotient:", quotient);
let remainder = number1 % number2; // modulus
console.log("Remainder:", remainder);
let exponentiation = number1 ** 2; // exponentiation
console.log("Exponentiation:", exponentiation);
let increment = number1++; // increment
console.log("Incremented number1:", number1);
let decrement = number2--; // decrement
console.log("Decremented number2:", number2);
let negation = -number1; // negation
console.log("Negation of number1:", negation);

let text = "It's mine \nand it's yours.";
console.log(text, "Length of text:", text.length);
console.log("Uppercase:", text.toUpperCase());
console.log("Lowercase:", text.toLowerCase());

const userName = "Peter";
const greeting = "Hello, " + userName + ". Welcome to JavaPay!";
console.log(greeting);
const greetingTwo = `Hello, ${userName}. Welcome to RubyPay!`;
console.log(greetingTwo);

let x = 10;
let y = "20";
console.log(typeof x.toString());
console.log(typeof Number(y));

// Mini-Bank Application
// let accountBalance = null;
// let depositAmount = Number(prompt("Enter deposit amount:"));
// accountBalance = depositAmount;

// let withdrawalAmount = Number(prompt("Enter withdrawal amount:"));
// accountBalance = accountBalance - withdrawalAmount;
// alert("Your current balance is: " + accountBalance);

// Assignment - Create a Savings Account Application that allows users to deposit, withdraw, and check their balance. The application should also calculate interest on the balance at a rate of 5% per annum.

// functions
// Way to declare a function
// function declaration
// let accountBalance = 0;
// let depositAmount = Number(prompt("Enter deposit amount:"));
// console.log(typeof depositAmount);

// function deposit() {
//   accountBalance = accountBalance + depositAmount;
//   console.log("Your current balance is: " + accountBalance);
// }

// deposit();
// deposit();

// let withdrawalAmount = Number(prompt("Enter withdrawal amount:"));

// function withdraw() {
//   accountBalance = accountBalance - withdrawalAmount;
//   console.log("Your current balance is: " + accountBalance);
// }
// withdraw();

// function calculateInterest(interestRate, giftAmount) {
//   // let interestRate = 0.05;
//   let interest = accountBalance * interestRate + giftAmount;
//   console.log("Interest calculated:", interest);
// }

// // Opay Interest
// calculateInterest(0.05, 400);

// // Palmpay Interest
// calculateInterest(0.03, 200);

// conditionals
// let a = 9;
// let b = 40;

// if (a === b) {
//   console.log("b is equals to a");
// } else if (a > b) {
//   console.log("a is greater than b");
// } else if (b > a) {
//   console.log("b is greater than a");
// } else {
//   console.log("b is not equal to a");
// }

// // if (b === a) {
// //   console.log("b is equal to a");
// // } else if (b < a) {
// //   console.log("b is less than a");
// // } else if (b > a) {
// //   console.log("b is greater than a");
// // } else {
// //   console.log("b is not equal to a");
// // }

// // savings account application with interest calculation
// let walletBalance = 0;
// let amount = Number(prompt("Enter the amount:"));
// function deposit() {
//   walletBalance = walletBalance + amount;
// }
// deposit();
// let interestAmount = walletBalance * 0.05;
// walletBalance = walletBalance + interestAmount;
// console.log(
//   "Your current balance coupled with our interest rate is now: " +
//     walletBalance,
// );

// let days = 365;
// let timeOfRequest = Number(prompt("Enter the day of request"));
// let withdrawalAmount = Number(prompt("Enter withdrawal amount:"));

// function withdraw(amount) {
//   if (withdrawalAmount > walletBalance) {
//     console.log("Insufficient funds");
//   } else if (timeOfRequest > days) {
//     console.log(
//       "Interest has been added to your balance and you cannot withdraw until it is another 365 days",
//     );
//   } else if (timeOfRequest < days) {
//     console.log(
//       `You're not eligible to withdraw your savings yet until it is ${days}`,
//     );
//   } else if (withdrawalAmount <= walletBalance && timeOfRequest === days) {
//     walletBalance = walletBalance - withdrawalAmount;
//     alert(
//       `You've succesfully witdrew the amount of ${withdrawalAmount} and your current balance is ${walletBalance}`,
//     );
//     console.log(walletBalance);
//   } else {
//     console.log("You're not a savings customer on this app!");
//   }
// }

// withdraw();

// Loops
// For Loop
for (let i = 5; i < 15; i++) {
  console.log(i);
}

// Advance Data Structures in Javascript
// Arrays
const departments = [
  "Biomedical Eng",
  "Computer Science",
  "Mechanical Eng",
  "Nursing",
];
console.log(departments);
console.log(departments[2]);

departments.push("AI Engineering");
console.log(departments);
departments.pop();
console.log(departments);

const person = {
  complexion: "dark",
  height: "tall",
  gender: "male",
  school: "Achievers Uni",
  nationality: "Nigerian",
};

console.log(person);
console.log(person.height);
person.nationality = "Canadian";
console.log(person);
