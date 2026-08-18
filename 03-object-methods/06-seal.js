// ==========================================
// Object.seal() method - Practice Examples
// ==========================================

// Example 1: Seal an object (can modify existing, can't add/delete)
// ==========================================
const person = {
    name: "Ali",
    age: 25,
    city: "Karachi"
};

console.log("Before seal:", person);

Object.seal(person);

// Can modify existing properties
person.age = 30; // Works!
person.city = "Lahore"; // Works!

// Cannot add new properties
person.country = "Pakistan"; // Won't work

// Cannot delete properties
delete person.name; // Won't work

console.log("After seal (modified existing):", person);
// { name: "Ali", age: 30, city: "Lahore" }

// Check if sealed
console.log("Is sealed?", Object.isSealed(person)); // true


// Example 2: Seal vs Freeze comparison
// ==========================================
const sealedObj = { name: "Ahmed", age: 28 };
const frozenObj = { name: "Sara", age: 25 };

Object.seal(sealedObj);
Object.freeze(frozenObj);

// Seal allows modification
sealedObj.age = 30; // ✅ Works
console.log("Sealed (modified):", sealedObj); // { name: "Ahmed", age: 30 }

// Freeze doesn't allow modification
frozenObj.age = 30; // ❌ Won't work
console.log("Frozen (unchanged):", frozenObj); // { name: "Sara", age: 25 }


// Example 3: Seal an array
// ==========================================
const colors = ["red", "blue", "green"];
console.log("Before seal:", colors);

Object.seal(colors);

// Can modify existing elements
colors[0] = "orange"; // Works
colors[1] = "purple"; // Works

// Cannot add/remove elements
try {
  colors.push("yellow"); // Won't work
} catch (e) {
  console.log("Push failed (sealed)");
}

try {
  colors.pop(); // Won't work
} catch (e) {
  console.log("Pop failed (sealed)");
}

try {
  colors[3] = "pink"; // Won't work (array length stays same)
} catch (e) {
  console.log("Add index failed (sealed)");
}

console.log("After seal (modified existing):", colors);
// ["orange", "purple", "green"]


// Example 4: Real-world - Configuration settings
// ==========================================
const config = {
    appName: "MyApp",
    version: "1.0",
    debugMode: true,
    maxUsers: 100
};

console.log("Initial config:", config);

// Seal the config to prevent adding/deleting
Object.seal(config);

// Can modify existing settings
config.version = "1.1"; //  Works
config.debugMode = false; //  Works
config.maxUsers = 200; //  Works

// Cannot add new settings
config.apiKey = "secret123"; //  Won't add
config.timeout = 5000; //  Won't add

// Cannot delete settings
delete config.appName; //  Won't work

console.log("Final config:", config);
// { appName: "MyApp", version: "1.1", debugMode: false, maxUsers: 200 }


