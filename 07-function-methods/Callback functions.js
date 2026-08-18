//Example 1
function greet(name) {
  console.log(`Hello, ${name}`);
}

function processUser(name, callback) {
  callback(name);
}

processUser("Ali", greet);
//Example 2
function add(a, b) {
  return a + b;
}

function calculate(a, b, callback) {
  const result = callback(a, b);
  console.log(result);
}

calculate(10, 5, add);
//Example 3
function calculate(a, b, operation) {
  console.log(operation(a, b));
}

calculate(10, 5, (a, b) => a * b);
calculate(10, 5, (a, b) => a - b);
calculate(10, 5, (a, b) => a + b);