// ==========================================
// Object.assign() method - Practice Examples
// ==========================================

// Example 1: Copy object (clone)
// ==========================================
const person = {
    name: "Ali",
    age: 25,
    city: "Karachi"
};

const copyPerson = Object.assign({}, person);
console.log("Original:", person);
console.log("Copy:", copyPerson);
console.log("Same reference?", person === copyPerson); // false


// Example 2: Merge two objects
// ==========================================
const user = {
    name: "Sara",
    email: "sara@email.com"
};

const details = {
    age: 30,
    city: "Lahore"
};

const merged = Object.assign({}, user, details);
console.log("Merged:", merged);
// { name: "Sara", email: "sara@email.com", age: 30, city: "Lahore" }


// Example 3: Add new properties to existing object
// ==========================================
const product = {
    name: "Laptop",
    price: 1000
};

console.log("Before:", product);

Object.assign(product, {
    brand: "Dell",
    inStock: true,
    discount: 10
});

console.log("After:", product);
// { name: "Laptop", price: 1000, brand: "Dell", inStock: true, discount: 10 }


// Example 4: Override properties (last one wins)
// ==========================================
const defaults = {
    theme: "light",
    language: "en",
    notifications: true
};

const userSettings = {
    theme: "dark",
    language: "ur"
};

const finalSettings = Object.assign({}, defaults, userSettings);
console.log("Default settings:", defaults);
console.log("User settings:", userSettings);
console.log("Final settings:", finalSettings);
// { theme: "dark", language: "ur", notifications: true }
