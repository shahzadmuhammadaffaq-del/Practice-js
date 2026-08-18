// ==========================================
// String includes() method
// ==========================================

// includes() checks whether a string contains
// a specific word or character.

// It returns:
// true  -> if the text exists
// false -> if the text does not exist


// Example 1
const name = "Affaq Mustafa";

console.log(name.includes("Affaq"));
console.log(name.includes("Mustafa"));
console.log(name.includes("Ahmed"));


// Example 2
const message = "I am learning JavaScript";

console.log(message.includes("JavaScript"));
console.log(message.includes("Python"));
console.log(message.includes("learning"));


// Example 3
const email = "affaq@gmail.com";

console.log(email.includes("@"));
console.log(email.includes(".com"));
console.log(email.includes("yahoo"));


// Example 4
const sentence = "Welcome to my JavaScript practice";

console.log(sentence.includes("JavaScript"));
console.log(sentence.includes("practice"));
console.log(sentence.includes("React"));