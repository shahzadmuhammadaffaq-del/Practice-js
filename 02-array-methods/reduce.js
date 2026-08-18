// ==========================================
// Array reduce() method - Practice Examples
// ==========================================

// Example 1: Sum of all numbers
// ==========================================
const numbers = [10, 20, 30, 40, 50];

const sum = numbers.reduce((accumulator, currentValue) => {
    return accumulator + currentValue;
}, 0);

console.log("Sum:", sum); // 150


// Example 2: Find the maximum number
// ==========================================
const scores = [45, 78, 92, 67, 88];

const maxScore = scores.reduce((max, current) => {
    return current > max ? current : max;
}, 0);

console.log("Maximum score:", maxScore); // 92


// Example 3: Count occurrences of items
// ==========================================
const fruits = ["apple", "banana", "apple", "orange", "banana", "apple"];

const fruitCount = fruits.reduce((count, fruit) => {
    count[fruit] = (count[fruit] || 0) + 1;
    return count;
}, {});

console.log("Fruit count:", fruitCount);
// Output: { apple: 3, banana: 2, orange: 1 }


// Example 4: Multiply all numbers
// ==========================================
const numbers2 = [2, 3, 4, 5];

const product = numbers2.reduce((acc, current) => {
    return acc * current;
}, 1);

console.log("Product:", product); // 120 (2*3*4*5)


// ==========================================
// BONUS: Key points
// ==========================================

// 1. reduce() returns a single value
const nums = [1, 2, 3, 4];
const result = nums.reduce((acc, curr) => acc + curr, 0);
console.log(result); // 10

// 2. Can be used to flatten arrays
const nested = [[1, 2], [3, 4], [5, 6]];
const flattened = nested.reduce((acc, curr) => acc.concat(curr), []);
console.log(flattened); // [1, 2, 3, 4, 5, 6]


// ==========================================
// Practice Exercises
// ==========================================

// Exercise 1: Calculate total price of items in cart
const cart = [
    { item: "Laptop", price: 1000 },
    { item: "Mouse", price: 50 },
    { item: "Keyboard", price: 80 }
];
// Calculate total price using reduce()
// Write your code here


// Exercise 2: Find the smallest number
const numbers3 = [15, 8, 22, 5, 30];
// Find minimum using reduce()
// Write your code here


// Exercise 3: Group objects by category
const products = [
    { name: "Laptop", category: "Electronics" },
    { name: "Shirt", category: "Clothing" },
    { name: "Phone", category: "Electronics" }
];
// Group products by category using reduce()
// Write your code here


// Exercise 4: Calculate average of numbers
const scores2 = [85, 90, 78, 92, 88];
// Calculate average using reduce()
// Write your code here