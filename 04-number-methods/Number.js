// ==========================================
// Number() method - Practice Examples
// ==========================================

// Example 1: Convert string to number
// ==========================================
const str1 = "42";
const str2 = "3.14";
const str3 = "-100";

console.log(Number(str1)); // 42
console.log(Number(str2)); // 3.14
console.log(Number(str3)); // -100


// Example 2: Convert different data types to number
// ==========================================
console.log(Number(true)); // 1
console.log(Number(false)); // 0
console.log(Number(null)); // 0
console.log(Number(undefined)); // NaN
console.log(Number("")); // 0
console.log(Number("   ")); // 0


// Example 3: Invalid conversions return NaN
// ==========================================
console.log(Number("hello")); // NaN
console.log(Number("42px")); // NaN
console.log(Number("abc123")); // NaN
console.log(Number({})); // NaN
console.log(Number([])); // 0 (special case)
console.log(Number([5])); // 5 (special case)


// Example 4: Converting arrays and objects
// ==========================================
console.log(Number([])); // 0
console.log(Number([10])); // 10
console.log(Number([1, 2])); // NaN
console.log(Number({})); // NaN
console.log(Number({ valueOf: () => 42 })); // 42


