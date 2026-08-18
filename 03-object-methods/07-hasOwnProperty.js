//Example 1
const person = {
  name: "Affaq",
  age: 22,
  city: "Lahore"
};

console.log(person.hasOwnProperty("name"));


console.log(person.hasOwnProperty("email"));
//Example 2
const student = {
  name: "Ali",
  course: "JavaScript",
  marks: 85
};

console.log(student.hasOwnProperty("course"));


console.log(student.hasOwnProperty("grade"));


console.log(student.hasOwnProperty("marks"));
//Example 3
const product = {
  name: "Laptop",
  price: 80000,
  brand: "Dell"
};

if (product.hasOwnProperty("price")) {
  console.log("Price is available");
} else {
  console.log("Price is not available");
}

