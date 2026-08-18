// ==========================================
// Array reverse() method - Practice Examples
// ==========================================

// Example 1: Reverse an array of numbers
// ==========================================
const numbers = [1, 2, 3, 4, 5];
console.log("Before reverse:", numbers); // [1, 2, 3, 4, 5]

numbers.reverse();
console.log("After reverse:", numbers); // [5, 4, 3, 2, 1]


// Example 2: Reverse an array of strings
// ==========================================
const fruits = ["apple", "banana", "orange", "mango"];
console.log("Before reverse:", fruits); // ["apple", "banana", "orange", "mango"]

fruits.reverse();
console.log("After reverse:", fruits); // ["mango", "orange", "banana", "apple"]


// Example 3: Reverse a string using split() and reverse()
// ==========================================
const word = "JavaScript";
const reversedWord = word.split("").reverse().join("");
console.log("Original word:", word); // "JavaScript"
console.log("Reversed word:", reversedWord); // "tpircSavaJ"

// Another example
const name = "Affaq";
const reversedName = name.split("").reverse().join("");
console.log("Original:", name); // "Affaq"
console.log("Reversed:", reversedName); // "qaffA"


// Example 4: Reverse an array and store in new variable
// ==========================================
const colors = ["red", "blue", "green", "yellow"];
console.log("Original:", colors); // ["red", "blue", "green", "yellow"]

// reverse() modifies the original array
const reversedColors = colors.reverse();
console.log("Reversed:", reversedColors); // ["yellow", "green", "blue", "red"]
console.log("Original is also changed:", colors); // ["yellow", "green", "blue", "red"]


// ==========================================
// BONUS: Key points
// ==========================================

// 1. reverse() modifies the original array
const arr = [1, 2, 3];
arr.reverse();
console.log(arr); // [3, 2, 1] - original changed

// 2. reverse() returns the reversed array (same reference)
const originalArr = [10, 20, 30];
const returnedArr = originalArr.reverse();
console.log(originalArr === returnedArr); // true (same array)

// 3. Common use: Reverse a string
const text = "Hello World";
const reversedText = text.split("").reverse().join("");
console.log(reversedText); // "dlroW olleH"


// ==========================================
// Practice Exercises
// ==========================================

// Exercise 1: Reverse an array of your favorite movies
const movies = ["Inception", "Titanic", "Avatar", "Gladiator"];
// Write your code here


// Exercise 2: Reverse the string "JavaScript is fun"
const sentence = "JavaScript is fun";
// Write your code here


// Exercise 3: Reverse an array and then reverse it back
const letters = ["A", "B", "C", "D", "E"];
// Reverse it, then reverse it again
// Write your code here


// Exercise 4: Create a palindrome checker
const word2 = "racecar";
// Check if word2 is palindrome (reads same forward and backward)
// Use reverse() to check
// Write your code here