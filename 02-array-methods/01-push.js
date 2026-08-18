// ==========================================
// Array push() method
// ==========================================

// push(element1, element2, ...)
// Adds one or more elements to the END of an array
// Returns: New length of the array
// Modifies: Original array


// Example 1: Basic usage - Adding single elements
// ==========================================

const fruits = [];

console.log("Before push:", fruits); // []
console.log("Length before:", fruits.length); // 0

// Add one element
fruits.push("apple");
console.log("After 1st push:", fruits); // ["apple"]
console.log("Length:", fruits.length); // 1

// Add another element
fruits.push("banana");
console.log("After 2nd push:", fruits); // ["apple", "banana"]
console.log("Length:", fruits.length); // 2

// Add third element
fruits.push("orange");
console.log("After 3rd push:", fruits); // ["apple", "banana", "orange"]
console.log("Length:", fruits.length); // 3

// Store the return value
const newLength = fruits.push("grape");
console.log("Return value (new length):", newLength); // 4
console.log("Final array:", fruits); // ["apple", "banana", "orange", "grape"]


// Example 2: Adding multiple elements at once
// ==========================================

const numbers = [1, 2, 3];

console.log("Before push:", numbers); // [1, 2, 3]

// Add multiple elements
numbers.push(4, 5, 6);
console.log("After adding 4,5,6:", numbers); // [1, 2, 3, 4, 5, 6]

// Add more elements
numbers.push(7, 8);
console.log("After adding 7,8:", numbers); // [1, 2, 3, 4, 5, 6, 7, 8]

// Can add any number of elements
const newLength2 = numbers.push(9, 10, 11, 12);
console.log("After adding 9,10,11,12:", numbers); // [1,2,3,4,5,6,7,8,9,10,11,12]
console.log("New length:", newLength2); // 12


// Example 3: Real-world application - Shopping Cart
// ==========================================

// Creating a shopping cart
const shoppingCart = [];

console.log("🛒 Empty Cart:", shoppingCart);

// Add items to cart
shoppingCart.push("Laptop");
console.log("Added Laptop:", shoppingCart);

shoppingCart.push("Mouse");
console.log("Added Mouse:", shoppingCart);

shoppingCart.push("Keyboard", "Monitor");
console.log("Added Keyboard & Monitor:", shoppingCart);

// Add multiple items at once
const newItems = ["Headphones", "Charger"];
shoppingCart.push(...newItems); // Using spread operator
console.log("Added more items:", shoppingCart);

// Get total items in cart
console.log("Total items in cart:", shoppingCart.length); // 6

// Display cart with prices (simulated)
const cartWithPrices = [];
cartWithPrices.push({ item: "Laptop", price: 1000 });
cartWithPrices.push({ item: "Mouse", price: 50 });
cartWithPrices.push({ item: "Keyboard", price: 80 });

console.log("Cart with prices:", cartWithPrices);
// [{item: "Laptop", price: 1000}, {item: "Mouse", price: 50}, {item: "Keyboard", price: 80}]


// Example 4: Building data dynamically
// ==========================================

// 1. Collecting user input (simulated)
const userNames = [];

// Simulate adding users
userNames.push("Ali");
userNames.push("Sara");
userNames.push("Ahmed");
userNames.push("Fatima");

console.log("Users:", userNames); // ["Ali", "Sara", "Ahmed", "Fatima"]

// 2. Building a list of scores
const scores = [];

// Add scores from a game
scores.push(85);
scores.push(92);
scores.push(78);
scores.push(96);
scores.push(88);

console.log("Scores:", scores); // [85, 92, 78, 96, 88]

// Calculate average
let total = 0;
for (let score of scores) {
    total += score;
}
const average = total / scores.length;
console.log("Average score:", average); // 87.8

// 3. Creating a todo list
const todoList = [];

// Add tasks
todoList.push("Learn JavaScript");
todoList.push("Practice Array methods");
todoList.push("Build a project", "Write documentation");

console.log("Todo List:", todoList);
// ["Learn JavaScript", "Practice Array methods", "Build a project", "Write documentation"]

// Add task with priority
todoList.push("Review code");
console.log("Updated Todo List:", todoList);

// 4. Logging events
const eventLog = [];

function logEvent(eventName) {
    const timestamp = new Date().toLocaleTimeString();
    eventLog.push(`${timestamp} - ${eventName}`);
    console.log(`Event logged: ${eventName}`);
}

logEvent("User logged in");
logEvent("User viewed profile");
logEvent("User updated settings");
logEvent("User logged out");

console.log("Event Log:", eventLog);
// ["14:30:25 - User logged in", "14:30:30 - User viewed profile", ...]


// ==========================================
// BONUS: push() vs other methods
// ==========================================

const arr = [1, 2, 3];

// push() - adds to END
arr.push(4);
console.log("push():", arr); // [1, 2, 3, 4]

// unshift() - adds to START
arr.unshift(0);
console.log("unshift():", arr); // [0, 1, 2, 3, 4]

// splice() - adds at specific position
arr.splice(2, 0, 99);
console.log("splice():", arr); // [0, 1, 99, 2, 3, 4]


// ==========================================
// KEY POINTS TO REMEMBER
// ==========================================

// 1. push() modifies the original array
const original = [1, 2];
original.push(3);
console.log(original); // [1, 2, 3] - Original is changed

// 2. push() returns the new length, NOT the array
const result = [10, 20].push(30);
console.log(result); // 3 (new length)
console.log(typeof result); // "number"

// 3. push() can add any data type
const mixed = [];
mixed.push("Hello");      // string
mixed.push(42);           // number
mixed.push(true);         // boolean
mixed.push(null);         // null
mixed.push({ name: "Ali" }); // object
mixed.push([1, 2, 3]);    // array

console.log("Mixed array:", mixed);
// ["Hello", 42, true, null, {name: "Ali"}, [1, 2, 3]]

// 4. push() with loop
const squares = [];
for (let i = 1; i <= 5; i++) {
    squares.push(i * i);
}
console.log("Squares:", squares); // [1, 4, 9, 16, 25]


// ==========================================
// PRACTICE EXERCISES
// ==========================================

// Exercise 1: Create an empty array called "colors" and add 4 colors
const colors = [];
colors.push("red", "blue", "green", "yellow");
console.log("Colors:", colors); // ["red", "blue", "green", "yellow"]

// Exercise 2: Build an array of even numbers from 2 to 10
const evenNumbers = [];
for (let i = 2; i <= 10; i += 2) {
    evenNumbers.push(i);
}
console.log("Even numbers:", evenNumbers); // [2, 4, 6, 8, 10]

// Exercise 3: Create a playlist
const playlist = [];
playlist.push("Song 1 - Artist A");
playlist.push("Song 2 - Artist B", "Song 3 - Artist C");
playlist.push("Song 4 - Artist D");
console.log("Playlist:", playlist);

// Exercise 4: Build an array of objects (students)
const students = [];
students.push({ name: "Ali", grade: "A" });
students.push({ name: "Sara", grade: "B" });
students.push({ name: "Ahmed", grade: "A+" });
console.log("Students:", students);