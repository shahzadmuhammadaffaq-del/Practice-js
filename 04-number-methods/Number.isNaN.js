// ==========================================
// Number.isNaN() method - Practice Examples
// ==========================================

// Example 1: Check if value is NaN (Not a Number)
// ==========================================
console.log(Number.isNaN(NaN)); // true
console.log(Number.isNaN(5)); // false
console.log(Number.isNaN("hello")); // false
console.log(Number.isNaN(undefined)); // false
console.log(Number.isNaN(null)); // false


// Example 2: Number.isNaN() vs global isNaN()
// ==========================================
console.log("=== Number.isNaN() ===");
console.log(Number.isNaN("hello")); // false (strict)
console.log(Number.isNaN("123")); // false
console.log(Number.isNaN(NaN)); // true
console.log(Number.isNaN(undefined)); // false

console.log("=== global isNaN() ===");
console.log(isNaN("hello")); // true (coerces to number)
console.log(isNaN("123")); // false
console.log(isNaN(NaN)); // true
console.log(isNaN(undefined)); // true


// Example 3: Validating user input
// ==========================================
function validateNumber(value) {
    if (Number.isNaN(value)) {
        console.log(` "${value}" is not a valid number`);
        return false;
    } else {
        console.log(` "${value}" is a valid number`);
        return true;
    }
}

validateNumber(42); //  "42" is a valid number
validateNumber(NaN); //  "NaN" is not a valid number
validateNumber("hello"); //  "hello" is a valid number (not NaN)
validateNumber(undefined); //  "undefined" is a valid number (not NaN)


// Example 4: Filter out NaN values from array
// ==========================================
const mixedData = [10, NaN, 20, "hello", NaN, 30, NaN, 40];
console.log("Original array:", mixedData);

const validNumbers = mixedData.filter(value => !Number.isNaN(value));
console.log("After removing NaN:", validNumbers);


// Only numbers (excluding strings)
const onlyNumbers = mixedData.filter(value => 
    typeof value === 'number' && !Number.isNaN(value)
);
console.log("Only valid numbers:", onlyNumbers);


