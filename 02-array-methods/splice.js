// ==========================================
// Array splice() method - Practice Examples
// ==========================================

// Example 1: Remove elements (delete)
// ==========================================
const fruits = ["apple", "banana", "orange", "mango", "grape"];
console.log("Before:", fruits); // ["apple", "banana", "orange", "mango", "grape"]

// Remove 2 elements starting from index 1
const removed = fruits.splice(1, 2);
console.log("Removed:", removed); // ["banana", "orange"]
console.log("After:", fruits); // ["apple", "mango", "grape"]


// Example 2: Add elements (insert)
// ==========================================
const colors = ["red", "blue", "yellow"];
console.log("Before:", colors); // ["red", "blue", "yellow"]

// Insert at index 2 (remove 0 elements, add new ones)
colors.splice(2, 0, "green", "purple");
console.log("After insert:", colors); // ["red", "blue", "green", "purple", "yellow"]


// Example 3: Replace elements (remove + add)
// ==========================================
const numbers = [10, 20, 30, 40, 50];
console.log("Before:", numbers); // [10, 20, 30, 40, 50]

// Replace 2 elements starting from index 1
const replaced = numbers.splice(1, 2, 25, 35);
console.log("Replaced:", replaced); // [20, 30]
console.log("After:", numbers); // [10, 25, 35, 40, 50]


// Example 4: Remove last element (like pop)
// ==========================================
const tasks = ["Task 1", "Task 2", "Task 3", "Task 4"];
console.log("Before:", tasks); // ["Task 1", "Task 2", "Task 3", "Task 4"]

// Remove last element using -1 index
const lastTask = tasks.splice(-1, 1);
console.log("Removed:", lastTask); // ["Task 4"]
console.log("After:", tasks); // ["Task 1", "Task 2", "Task 3"]


// ==========================================
// BONUS: Key points
// ==========================================

// 1. splice() modifies the original array
const arr = [1, 2, 3, 4];
arr.splice(1, 1);
console.log(arr); // [1, 3, 4] - original changed

// 2. splice() returns removed elements as array
const removed2 = arr.splice(0, 1);
console.log(removed2); // [1] - returns array

// 3. Adding elements at beginning
const letters = ["b", "c", "d"];
letters.splice(0, 0, "a");
console.log(letters); // ["a", "b", "c", "d"]


// ==========================================
// Practice Exercises
// ==========================================

// Exercise 1: Remove "orange" from array
const fruits2 = ["apple", "banana", "orange", "mango"];
// Remove "orange" (index 2)
// Write your code here


// Exercise 2: Insert "grape" and "kiwi" at position 2
const fruits3 = ["apple", "banana", "orange"];
// Insert at index 2
// Write your code here


// Exercise 3: Replace "banana" with "strawberry"
const fruits4 = ["apple", "banana", "orange"];
// Replace at index 1
// Write your code here


// Exercise 4: Remove first 2 elements
const numbers2 = [10, 20, 30, 40, 50];
// Remove first 2 elements
// Write your code here