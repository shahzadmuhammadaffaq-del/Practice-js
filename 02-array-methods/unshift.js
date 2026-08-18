// ==========================================
// Array unshift() method - Practice Examples
// ==========================================

// Example 1: Add single element at the beginning
// ==========================================
const fruits = ["banana", "orange", "mango"];
console.log("Before:", fruits); // ["banana", "orange", "mango"]

fruits.unshift("apple");
console.log("After:", fruits); // ["apple", "banana", "orange", "mango"]


// Example 2: Add multiple elements at the beginning
// ==========================================
const numbers = [30, 40, 50];
console.log("Before:", numbers); // [30, 40, 50]

numbers.unshift(10, 20);
console.log("After:", numbers); // [10, 20, 30, 40, 50]


// Example 3: unshift() returns new length
// ==========================================
const colors = ["blue", "green"];
console.log("Before:", colors); // ["blue", "green"]
console.log("Length before:", colors.length); // 2

const newLength = colors.unshift("red", "yellow");
console.log("After:", colors); // ["red", "yellow", "blue", "green"]
console.log("Return value (new length):", newLength); // 4


// Example 4: Real-world - Adding tasks to todo list
// ==========================================
const todoList = ["Learn JavaScript", "Practice Arrays"];
console.log("Todo List:", todoList); // ["Learn JavaScript", "Practice Arrays"]

// Add high priority task at beginning
todoList.unshift("Complete project");
console.log("After high priority:", todoList); 
// ["Complete project", "Learn JavaScript", "Practice Arrays"]

// Add multiple urgent tasks
todoList.unshift("Fix bugs", "Review code");
console.log("After urgent tasks:", todoList);
// ["Fix bugs", "Review code", "Complete project", "Learn JavaScript", "Practice Arrays"]


// ==========================================
// BONUS: Key points
// ==========================================

// 1. unshift() modifies the original array
const arr = [2, 3, 4];
arr.unshift(1);
console.log(arr); // [1, 2, 3, 4] - original changed

// 2. unshift() vs push()
const nums = [2, 3, 4];
nums.unshift(1); // Add to START
console.log("unshift:", nums); // [1, 2, 3, 4]

nums.push(5); // Add to END
console.log("push:", nums); // [1, 2, 3, 4, 5]

// 3. Can add any data type
const mixed = ["b", "c"];
mixed.unshift(1, true, "a");
console.log(mixed); // [1, true, "a", "b", "c"]


// ==========================================
// Practice Exercises
// ==========================================

// Exercise 1: Add "start" at the beginning of array
const tasks = ["middle", "end"];
// Write your code here


// Exercise 2: Add three numbers at the beginning
const numbers2 = [4, 5, 6];
// Add 1, 2, 3 at the beginning
// Write your code here


// Exercise 3: Store the new length after unshift
const letters = ["b", "c"];
// Use unshift to add "a" and store the returned length
// Write your code here


// Exercise 4: Build a playlist (newest first)
const playlist = ["Song 3", "Song 4"];
// Add "Song 1", "Song 2" at the beginning
// Write your code here