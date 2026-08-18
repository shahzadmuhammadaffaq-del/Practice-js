// ==========================================
// Number.parseInt() method - Practice Examples
// ==========================================

// Example 1: Basic usage - Parse integers
// ==========================================
console.log(Number.parseInt("42")); 
console.log(Number.parseInt("-99"));
console.log(Number.parseInt("100")); 
console.log(Number.parseInt("0")); 


// Example 2: Parse with extra characters
// ==========================================
console.log(Number.parseInt("42px")); 
console.log(Number.parseInt("100.50")); 
console.log(Number.parseInt("10.99 dollars")); 
console.log(Number.parseInt("  -25  ")); 


// Example 3: Invalid inputs return NaN
// ==========================================
console.log(Number.parseInt("abc")); // 
console.log(Number.parseInt("hello123")); //
console.log(Number.parseInt("px100")); // 
console.log(Number.parseInt("")); // 


// Example 4: parseInt with radix (base)
// ==========================================
// Binary (base 2)
console.log(Number.parseInt("1010", 2)); 
console.log(Number.parseInt("1111", 2)); 

// Octal (base 8)
console.log(Number.parseInt("17", 8)); 

// Hexadecimal (base 16)
console.log(Number.parseInt("A", 16)); 
console.log(Number.parseInt("FF", 16)); 

// Default radix is 10 (decimal)
console.log(Number.parseInt("42", 10)); 


