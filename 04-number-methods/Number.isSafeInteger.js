
// ==========================================
// Number.isSafeInteger() method - Practice Examples
// ==========================================

// Example 1: Basic usage - Check if number is a safe integer
// ==========================================
const num1 = 25;
const num2 = 25.5;
const num3 = -100;
const num4 = 9007199254740991; // MAX_SAFE_INTEGER

console.log(Number.isSafeInteger(num1)); // true
console.log(Number.isSafeInteger(num2)); // false
console.log(Number.isSafeInteger(num3)); // true
console.log(Number.isSafeInteger(num4)); // true


// Example 2: Unsafe integers (beyond safe range)
// ==========================================
const unsafe1 = 9007199254740992; // MAX_SAFE_INTEGER + 1
const unsafe2 = -9007199254740992; // MIN_SAFE_INTEGER - 1
const safe1 = 1234567890123456;

console.log(Number.isSafeInteger(unsafe1)); // false
console.log(Number.isSafeInteger(unsafe2)); // false
console.log(Number.isSafeInteger(safe1)); // true


// Example 3: Non-number values return false
// ==========================================
const val1 = "25";
const val2 = NaN;
const val3 = null;
const val4 = undefined;
const val5 = true;

console.log(Number.isSafeInteger(val1)); // false
console.log(Number.isSafeInteger(val2)); // false
console.log(Number.isSafeInteger(val3)); // false
console.log(Number.isSafeInteger(val4)); // false
console.log(Number.isSafeInteger(val5)); // false


// Example 4: Comparing isInteger() vs isSafeInteger()
// ==========================================
const largeNum = 9007199254740992;

console.log(Number.isInteger(largeNum)); 
console.log(Number.isSafeInteger(largeNum)); 

const smallNum = 42;
console.log(Number.isInteger(smallNum)); 
console.log(Number.isSafeInteger(smallNum)); 
const decimal = 42.5;
console.log(Number.isInteger(decimal)); 
console.log(Number.isSafeInteger(decimal)); 