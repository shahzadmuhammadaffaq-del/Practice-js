// ==========================================
// String startsWith() method
// ==========================================

// startsWith(searchString, position)
// It checks if a string starts with specified characters
// Returns: true or false (boolean)


// Example 1: Basic usage - Check if string starts with specific word
// ==========================================
const sentence = "JavaScript is awesome";

console.log(sentence.startsWith("JavaScript")); // true
console.log(sentence.startsWith("Java"));       // true
console.log(sentence.startsWith("Script"));     // false (case-sensitive)
console.log(sentence.startsWith("javascript")); // false (case-sensitive)

// Case-insensitive check
const lowerSentence = sentence.toLowerCase();
console.log(lowerSentence.startsWith("javascript")); // true


// Example 2: Check file extension or URL
// ==========================================
const filename = "document.pdf";
const url = "https://www.google.com";

console.log(filename.startsWith("document")); // true
console.log(filename.startsWith("image"));    // false

console.log(url.startsWith("https"));  // true
console.log(url.startsWith("http"));   // true
console.log(url.startsWith("ftp"));    // false

// Practical use: Validate file type
if (filename.startsWith("report")) {
    console.log("This is a report file");
}


// Example 3: Using position parameter (start checking from specific index)
// ==========================================
const message = "Hello World! Welcome to JavaScript";

// Check from position 6 (starts at "World")
console.log(message.startsWith("World", 6));   // true
console.log(message.startsWith("Hello", 0));   // true
console.log(message.startsWith("World", 0));   // false

// Check from position 13 (starts at "Welcome")
console.log(message.startsWith("Welcome", 13)); // true

// Practical: Check after a specific word
const email = "user: affaq@gmail.com";
console.log(email.startsWith("affaq", 6)); // true (starts at position 6)


// Example 4: Real-world applications
// ==========================================

// 1. Filter array by starting letter/word
const names = ["Ahmed", "Ali", "Sara", "Ayesha", "Omar"];

const startsWithA = names.filter(name => name.startsWith("A"));
console.log(startsWithA); // ["Ahmed", "Ali", "Ayesha"]

// 2. Check phone number format
const phone = "+92-300-1234567";
console.log(phone.startsWith("+92")); // true (Pakistan code)

// 3. Check if command starts with specific keyword
const command = "npm install react";

if (command.startsWith("npm")) {
    console.log("This is an npm command");
} else if (command.startsWith("git")) {
    console.log("This is a git command");
}

// 4. Validate email domain
const email2 = "test@gmail.com";
console.log(email2.startsWith("test")); // true

// 5. Check if string has a prefix
const productCode = "PRD-2024-001";
const hasPrefix = productCode.startsWith("PRD-");
console.log(hasPrefix); // true


// ==========================================
// Comparison with other methods
// ==========================================

const text = "Hello World";

console.log(text.startsWith("Hello"));  // true
console.log(text.endsWith("World"));    // true (endsWith checks the end)
console.log(text.includes("lo Wo"));    // true (includes checks anywhere)

// ==========================================
// Key Points
// ==========================================

// 1. Case-sensitive
console.log("JavaScript".startsWith("javascript")); // false

// 2. Returns boolean (true/false)
const result = "Hello".startsWith("He");
console.log(typeof result); // "boolean"

// 3. Position parameter is optional (default is 0)
console.log("Hello".startsWith("ello", 1)); // true

// 4. Empty string always returns true
console.log("Hello".startsWith("")); // true
console.log("".startsWith(""));      // true