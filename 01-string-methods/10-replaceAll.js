// ==========================================
// String replaceAll() method
// ==========================================

// replaceAll(searchValue, newValue)
// It replaces ALL matching values.


// Example 1
const message = "I love JavaScript JavaScript";

const updatedMessage = message.replaceAll("JavaScript", "React");

console.log(updatedMessage);
// Output: "I love React React"


// Example 2
const name = "Hello Affaq Affaq";

const updatedName = name.replaceAll("Affaq", "Muhammad");

console.log(updatedName);
// Output: "Hello Muhammad Muhammad"


// Example 3
const sentence = "I like blue color and blue sky";

const updatedSentence = sentence.replaceAll("blue", "green");

console.log(updatedSentence);
// Output: "I like green color and green sky"


// Example 4
const email = "affaq@gmail.com and john@gmail.com";

const updatedEmail = email.replaceAll("gmail", "yahoo");

console.log(updatedEmail);
// Output: "affaq@yahoo.com and john@yahoo.com"


// ==========================================
// Key Difference Between replace() and replaceAll()
// ==========================================

// replace() → replaces ONLY the first match
// replaceAll() → replaces ALL matches

// Example showing the difference:
const text = "I like cats. Cats are cute. I have 2 cats.";

console.log(text.replace("cats", "dogs"));


console.log(text.replaceAll("cats", "dogs"));



console.log(text.replaceAll("cats", "dogs"));
