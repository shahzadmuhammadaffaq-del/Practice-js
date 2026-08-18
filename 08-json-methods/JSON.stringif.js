//Example 1
const firstUser = {
  name: "Ali",
  age: 20
};

const firstJsonData = JSON.stringify(firstUser);

console.log(firstJsonData);

//Example 2
const secondStudent = {
  name: "Sara",
  age: 22,
  subjects: ["JavaScript", "HTML", "CSS"]
};

const secondJsonData = JSON.stringify(secondStudent);

console.log(secondJsonData);
console.log(typeof secondJsonData);

//Example 3
const product = {
  name: "Laptop",
  price: 50000,
  details: {
    brand: "Dell",
    ram: "16GB"
  }
};

const productJson = JSON.stringify(product);

console.log(productJson);  