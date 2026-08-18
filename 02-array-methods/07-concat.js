// ==========================================
// Array concat() method - Practice Examples
// ==========================================

// Example 1: Merge two arrays
// ==========================================
const fruits1 = ["apple", "banana"];
const fruits2 = ["orange", "mango"];

const allFruits = fruits1.concat(fruits2);
console.log("All Fruits:", allFruits);
// Output: ["apple", "banana", "orange", "mango"]


// Example 2: Merge multiple arrays
// ==========================================
const numbers1 = [1, 2, 3];
const numbers2 = [4, 5, 6];
const numbers3 = [7, 8, 9];

const allNumbers = numbers1.concat(numbers2, numbers3);
console.log("All Numbers:", allNumbers);
// Output: [1, 2, 3, 4, 5, 6, 7, 8, 9]


// Example 3: Merge arrays with individual values
// ==========================================
const colors = ["red", "blue"];
const moreColors = colors.concat("green", "yellow", "purple");

console.log("More Colors:", moreColors);
// Output: ["red", "blue", "green", "yellow", "purple"]


// Example 4: Combine shopping lists
// ==========================================
const groceryList = ["milk", "eggs", "bread"];
const vegetableList = ["carrots", "tomatoes"];
const fruitList = ["apples", "bananas"];

const completeList = groceryList.concat(vegetableList, fruitList);
console.log("Complete Shopping List:", completeList);
// Output: ["milk", "eggs", "bread", "carrots", "tomatoes", "apples", "bananas"]


// ==========================================
// BONUS: Key points to remember
// ==========================================

// 1. concat() does NOT modify original arrays
const arr1 = [1, 2];
const arr2 = [3, 4];
arr1.concat(arr2);
console.log("Original arr1:", arr1); // [1, 2] - unchanged

// 2. concat() returns a NEW array
const original = [1, 2, 3];
const copy = original.concat();
console.log("Copy:", copy); // [1, 2, 3]
console.log("Same reference?", original === copy); // false


// ==========================================
// Practice Exercises for You
// ==========================================

// Exercise 1: Merge three arrays of your favorite foods
const food1 = ["Pizza", "Burger"];
const food2 = ["Pasta", "Salad"];
const food3 = ["Sushi", "Tacos"];
// Write your code here


// Exercise 2: Merge array with numbers and strings
const nums = [10, 20, 30];
// Add "forty", 50, "sixty" using concat()
// Write your code here
const combined = nums.concat("forty", 50, "sixty");

// Exercise 3: Combine student names from two classes
const classA = ["Ali", "Sara"];
const classB = ["Ahmed", "Fatima"];
// Combine both classes into one array
// Write your code here


// Exercise 4: Create a copy of an array using concat()
const scores = [85, 92, 78, 96];
// Create a copy using concat()
// Write your code here