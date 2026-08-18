// ==========================================
// Object.freeze() method - Practice Examples
// ==========================================

// Example 1: Freeze an object (cannot modify)
// ==========================================
const person = {
    name: "Ali",
    age: 25,
    city: "Karachi"
};

console.log("Before freeze:", person);

Object.freeze(person);

// Trying to modify
person.age = 30; // Won't work
person.country = "Pakistan"; // Won't work
delete person.name; // Won't work

console.log("After freeze (unchanged):", person);
// { name: "Ali", age: 25, city: "Karachi" }

// Check if frozen
console.log("Is frozen?", Object.isFrozen(person)); // true


// Example 2: Freeze prevents adding, deleting, modifying
// ==========================================
const user = {
    username: "john_doe",
    email: "john@email.com"
};

Object.freeze(user);

// All these operations FAIL silently
user.username = "johndoe"; // Cannot modify
user.password = "12345"; // Cannot add
delete user.email; // Cannot delete

console.log("User (unchanged):", user);
// { username: "john_doe", email: "john@email.com" }


// Example 3: Freeze an array
// ==========================================
const colors = ["red", "blue", "green"];
console.log("Before:", colors);

Object.freeze(colors);

// Cannot modify array
try {
  colors.push("yellow"); // Error in strict mode
} catch (e) {
  console.log("Push failed (frozen)");
}

try {
  colors[0] = "orange"; // Won't work
} catch (e) {
  console.log("Modify failed (frozen)");
}

try {
  colors.pop(); // Won't work
} catch (e) {
  console.log("Pop failed (frozen)");
}

console.log("After freeze (unchanged):", colors);
// ["red", "blue", "green"]


// Example 4: Freeze is shallow (nested objects not frozen)
// ==========================================
const config = {
    appName: "MyApp",
    version: "1.0",
    settings: {
        theme: "dark",
        language: "en"
    }
};

Object.freeze(config);

// Top level is frozen
config.appName = "NewApp"; // Won't work

// BUT nested object is NOT frozen
config.settings.theme = "light"; // Works!
config.settings.newSetting = "value"; // Works!

console.log("Config:", config);
// { 
//   appName: "MyApp", 
//   version: "1.0", 
//   settings: { theme: "light", language: "en", newSetting: "value" } 
// }
