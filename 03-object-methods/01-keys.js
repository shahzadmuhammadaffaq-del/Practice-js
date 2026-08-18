//Example 1

const person = {
  name: "Affaq",
  age: 22,
  city: "Lahore"
};

const keys = Object.keys(person);

console.log(keys);


//Example 2
const student = {
  name: "Ali",
  age: 20,
  course: "JavaScript"
};

const keys2 = Object.keys(student);

keys2.forEach((key) => {
  console.log(key);
});


//Example 3
const car = {
  brand: "Toyota",
  model: "Corolla",
  year: 2024,
  color: "White"
};

const totalProperties = Object.keys(car).length;

console.log(totalProperties);
