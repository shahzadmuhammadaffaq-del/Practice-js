//Example 1
const today = new Date();

const month = today.getMonth();

console.log(month);

//Example 2
const exampleDate = new Date("2026-05-15");

console.log(exampleDate.getMonth());
//Example 3
const date = new Date("2026-08-18");

const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December"
];

const monthName = months[date.getMonth()];

console.log(monthName);