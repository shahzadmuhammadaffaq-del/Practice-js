//Example no 1
const person = {
  name: "Affaq",
  age: 22,
  city: "Lahore"
};

const entries = Object.entries(person);

console.log(entries);
//Example no 2
const student = {
  name: "Ali",
  course: "JavaScript",
  marks: 85
};

Object.entries(student).forEach(([key, value]) => {
  console.log(key, ":", value);
});

//Example no 3
const product = {
  name: "Laptop",
  price: 80000,
  brand: "Dell"
};

const entries3 = Object.entries(product);

const newProduct = Object.fromEntries(entries3);

console.log(newProduct);