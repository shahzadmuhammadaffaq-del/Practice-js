// ==========================================
// String split() method
// ==========================================

// split(separator, limit)
// It splits a string into an array of substrings


// Example 1: Split by space (words)
// ==========================================
const sentence = "I love JavaScript programming";

const words = sentence.split(" ");

console.log(words);
// Output: ["I", "love", "JavaScript", "programming"]

console.log(words[0]); // "I"
console.log(words[2]); // "JavaScript"


// Example 2: Split by comma (CSV data)
// ==========================================
const fruits = "apple,banana,orange,grape,mango";

const fruitArray = fruits.split(",");

console.log(fruitArray);
// Output: ["apple", "banana", "orange", "grape", "mango"]

// Loop through each fruit
fruitArray.forEach(fruit => {
    console.log("I like " + fruit);
});


// Example 3: Split by character and use limit
// ==========================================
const email = "affaq@gmail.com";

const parts = email.split("@");

console.log(parts);
// Output: ["affaq", "gmail.com"]

console.log("Username: " + parts[0]); // "affaq"
console.log("Domain: " + parts[1]);   // "gmail.com"

// With limit parameter
const limitedParts = email.split("@", 1);
console.log(limitedParts); // ["affaq"]


// Example 4: Split with empty string (character by character)
// ==========================================
const word = "HELLO";

const letters = word.split("");

console.log(letters);
// Output: ["H", "E", "L", "L", "O"]

// Reverse the word
const reversed = letters.reverse().join("");
console.log(reversed); // "OLLEH"

// Or in one line
console.log(word.split("").reverse().join("")); // "OLLEH"


// ==========================================
// Bonus: Real-world use cases
// ==========================================

// 1. Count words in a sentence
const text = "JavaScript is awesome and fun";
const wordCount = text.split(" ").length;
console.log("Word count:", wordCount); // 5

// 2. Extract file extension
const filename = "image.jpg";
const fileParts = filename.split(".");
console.log("File name:", fileParts[0]); // "image"
console.log("Extension:", fileParts[1]); // "jpg"

// 3. Convert string to array and modify
const colors = "red,blue,green";
const colorArray = colors.split(",");
colorArray.push("yellow");
console.log(colorArray); // ["red", "blue", "green", "yellow"]
console.log(colorArray.join(" | ")); // "red | blue | green | yellow"