//Example 1
function calculate(a, b, operation) {
  return operation(a, b);
}

function add(x, y) {
  return x + y;
}

console.log(calculate(10, 5, add));
//Example 2
function calculate(a, b, operation) {
  return operation(a, b);
}

console.log(calculate(10, 5, (x, y) => x * y));
console.log(calculate(10, 5, (x, y) => x - y));
//Example 3
function multiplier(number) {
  return function (value) {
    return number * value;
  };
}

const double = multiplier(2);
const triple = multiplier(3);

console.log(double(5));
console.log(triple(5));