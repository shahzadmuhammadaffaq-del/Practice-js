// ==========================================
// Number.parseFloat() method - Practice Examples
// ==========================================

// Example 1: Basic usage - Parse floating point numbers
// ==========================================
console.log(Number.parseFloat("3.14")); 
console.log(Number.parseFloat("42")); 
console.log(Number.parseFloat("-99.5")); 
console.log(Number.parseFloat("0.5")); 


// Example 2: Parse strings with extra characters
// ==========================================
console.log(Number.parseFloat("3.14abc")); // 3.14
console.log(Number.parseFloat("42px")); // 42
console.log(Number.parseFloat("100.50 dollars")); // 100.5
console.log(Number.parseFloat("  -25.75  ")); // -25.75 (trims spaces)


// Example 3: Invalid inputs return NaN
// ==========================================
console.log(Number.parseFloat("abc")); // NaN
console.log(Number.parseFloat("hello123")); // NaN
console.log(Number.parseFloat("px42")); // NaN
console.log(Number.parseFloat("")); // NaN


// Example 4: parseFloat vs parseInt
// ==========================================
const value = "42.75";

console.log(Number.parseFloat(value)); // 42.75
console.log(Number.parseInt(value)); // 42
console.log(Number.parseFloat("10.99")); // 10.99
console.log(Number.parseInt("10.99")); // 10

