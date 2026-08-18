// ==========================================
// Array sort() method - Practice Examples
// ==========================================

// Example 1: Sort strings (alphabetical order)
// ==========================================
const fruits = ["banana", "apple", "mango", "orange", "grape"];
console.log("Before sort:", fruits); // ["banana", "apple", "mango", "orange", "grape"]

fruits.sort();
console.log("After sort:", fruits); // ["apple", "banana", "grape", "mango", "orange"]


// Example 2: Sort numbers (ascending order)
// ==========================================
const numbers = [40, 10, 30, 20, 50];
console.log("Before sort:", numbers); // [40, 10, 30, 20, 50]

numbers.sort((a, b) => a - b);
console.log("Ascending:", numbers); // [10, 20, 30, 40, 50]


// Example 3: Sort numbers (descending order)
// ==========================================
const scores = [85, 92, 78, 96, 88];
console.log("Before sort:", scores); // [85, 92, 78, 96, 88]

scores.sort((a, b) => b - a);
console.log("Descending:", scores); // [96, 92, 88, 85, 78]


// Example 4: Sort objects by property
// ==========================================
const students = [
    { name: "Ali", age: 25 },
    { name: "Sara", age: 22 },
    { name: "Ahmed", age: 28 },
    { name: "Fatima", age: 20 }
];

console.log("Before sort:", students);

// Sort by age (ascending)
students.sort((a, b) => a.age - b.age);
console.log("Sorted by age:", students);
// [{name: "Fatima", age: 20}, {name: "Sara", age: 22}, {name: "Ali", age: 25}, {name: "Ahmed", age: 28}]

// Sort by name (alphabetical)
students.sort((a, b) => a.name.localeCompare(b.name));
console.log("Sorted by name:", students);
// [{name: "Ahmed", age: 28}, {name: "Ali", age: 25}, {name: "Fatima", age: 20}, {name: "Sara", age: 22}]


// ==========================================
// BONUS: Key points
// ==========================================

// 1. sort() modifies the original array
const arr = [3, 1, 4, 2];
arr.sort();
console.log(arr); // [1, 2, 3, 4] - original changed

// 2. Default sort converts to strings (causes issues with numbers)
const nums = [10, 5, 100, 25];
nums.sort(); // Default (wrong for numbers)
console.log(nums); // [10, 100, 25, 5] - wrong!

// Correct way for numbers
nums.sort((a, b) => a - b);
console.log(nums); // [5, 10, 25, 100] - correct


// ==========================================
// Practice Exercises
// ==========================================

// Exercise 1: Sort these words alphabetically
const words = ["zebra", "apple", "mango", "banana"];
// Write your code here


// Exercise 2: Sort these numbers in ascending order
const marks = [78, 92, 65, 88, 95];
// Write your code here


// Exercise 3: Sort these numbers in descending order
const prices = [250, 100, 400, 150, 300];
// Write your code here


// Exercise 4: Sort products by price (ascending)
const products = [
    { name: "Laptop", price: 1000 },
    { name: "Mouse", price: 50 },
    { name: "Keyboard", price: 80 },
    { name: "Monitor", price: 300 }
];
// Sort by price (lowest to highest)
// Write your code here