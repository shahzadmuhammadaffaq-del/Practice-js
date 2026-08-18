// ==========================================
// Array filter() method - Practice Examples
// ==========================================

// filter() creates a NEW array containing
// all elements that pass a condition.

// Syntax:
// array.filter(function(element) {
//     return condition;
// });


// ==========================================
// Example 1: Filter numbers greater than 10
// ==========================================
const numbers = [5, 10, 15, 20, 25];

console.log("Before:", numbers);

const result = numbers.filter(function (num) {
    return num > 10;
});

console.log("After filter:", result);
// [15, 20, 25]


// ==========================================
// Example 2: Filter even numbers
// ==========================================
const numbers2 = [1, 2, 3, 4, 5, 6, 7, 8];

console.log("Before:", numbers2);

const evenNumbers = numbers2.filter(function (num) {
    return num % 2 === 0;
});

console.log("Even numbers:", evenNumbers);
// [2, 4, 6, 8]


// ==========================================
// Example 3: Filter names by length
// ==========================================
const names = ["Ali", "Ahmed", "Affaq", "Usman", "Joe"];

console.log("Before:", names);

const longNames = names.filter(function (name) {
    return name.length > 4;
});

console.log("Names longer than 4 characters:", longNames);
// ["Ahmed", "Affaq", "Usman"]


// ==========================================
// Example 4: Real-world - Filter products
// ==========================================
const products = [
    { name: "Laptop", price: 80000 },
    { name: "Mouse", price: 2000 },
    { name: "Keyboard", price: 5000 },
    { name: "Monitor", price: 30000 }
];

console.log("Products:", products);

const expensiveProducts = products.filter(function (product) {
    return product.price > 10000;
});

console.log("Expensive products:", expensiveProducts);

