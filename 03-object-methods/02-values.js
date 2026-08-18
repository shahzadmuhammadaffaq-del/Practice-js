//Example 1
const person = {
  name: "Affaq",
  age: 22,
  city: "Lahore"
};

const values1 = Object.values(person);

console.log(values1);
//Example 2
const student = {
  name: "Ali",
  course: "JavaScript",
  marks: 85
};

const values2 = Object.values(student);

values2.forEach((value) => {
  console.log(value);
});

//Example 3
const expenses = {
  food: 500,
  transport: 300,
  shopping: 700
};

const values3 = Object.values(expenses);

const total = values3.reduce((sum, value) => sum + value, 0);

console.log(total);
