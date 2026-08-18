//Example 1
const greet = function () {
  console.log("Hello, JavaScript!");
};

greet();
//Example 2
const add = function (a, b) {
  return a + b;
};

console.log(add(10, 20));
console.log(add(5, 7));

//Example 3
const checkAge = function (age) {
  if (age >= 18) {
    return "You are an adult";
  } else {
    return "You are a minor";
  }
};

console.log(checkAge(20));
console.log(checkAge(15));