//Example 1
const entries = [
  ["name", "Affaq"],
  ["age", 22],
  ["city", "Lahore"]
];

const person = Object.fromEntries(entries);

console.log(person);

        //Example 2
        const student = {
  name: "Ali",
  marks: 85,
  course: "JavaScript"
};

const entries2 = Object.entries(student);

console.log(entries2);


const newStudent = Object.fromEntries(entries2);

console.log(newStudent);
//Example 3
const fruits = [
  ["apple", 100],
  ["banana", 50],
  ["orange", 80]
];

const fruitPrices = Object.fromEntries(fruits);

console.log(fruitPrices);


