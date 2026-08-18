//Example 1
function showNumbers(...numbers) {
  console.log(numbers);
}

showNumbers(10, 20, 30);

//Example 2
function sum(...numbers) {
  let total = 0;

  for (let number of numbers) {
    total += number;
  }

  return total;
}

console.log(sum(10, 20, 30));
console.log(sum(5, 10, 15, 20));
//Example 3
function introduce(name, ...hobbies) {
  console.log(`Name: ${name}`);
  console.log(`Hobbies: ${hobbies}`);
}

introduce("Ali", "Football", "Gaming", "Coding");