//Example 1
function greet(name = "Guest") {
  console.log(`Hello, ${name}`);
}

greet("Ali");
greet();
//Example 2
function introduce(name = "Unknown", age = 18, city = "Lahore") {
  console.log(`${name} is ${age} years old and lives in ${city}.`);
}

introduce("Ahmed", 22, "Karachi");
introduce("Sara");
introduce();
//Example 3
function calculatePrice(price, tax = 0.10) {
  return price + price * tax;
}

console.log(calculatePrice(100));
console.log(calculatePrice(100, 0.20));
console.log(calculatePrice(500));