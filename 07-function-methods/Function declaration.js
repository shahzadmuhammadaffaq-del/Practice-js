//Example 1
function greet() {
  console.log("Hello, JavaScript!");
}

greet();
//Example 2
function greet(name) {
  console.log(`Hello, ${name}!`);
}

greet("Ali");
greet("Sara");
//Example 3
function add(a, b) {
  return a + b;
}

const result1 = add(10, 20);
const result2 = add(5, 15);

console.log(result1);
console.log(result2);