// ==========================================
// String indexOf() method
// ==========================================

// indexOf() returns the index/position where
// the specified text first appears.
//
// If the text is not found, it returns -1.


// Example 1
const name = "Affaq Mustafa";

console.log(name.indexOf("A"));
console.log(name.indexOf("f"));
console.log(name.indexOf("Mustafa"));


// Example 2
const message = "I am learning JavaScript";

console.log(message.indexOf("I"));
console.log(message.indexOf("learning"));
console.log(message.indexOf("JavaScript"));


// Example 3
const email = "affaq@gmail.com";

console.log(email.indexOf("@"));
console.log(email.indexOf("."));
console.log(email.indexOf("gmail"));


// Example 4
const sentence = "JavaScript is very powerful";

console.log(sentence.indexOf("JavaScript"));
console.log(sentence.indexOf("very"));
console.log(sentence.indexOf("Python"));