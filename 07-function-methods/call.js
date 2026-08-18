//Example 1
const student = {
  name: "Ali"
};

function greet() {
  console.log(`Hello, my name is ${this.name}`);
}

greet.call(student);

//Example 2
const person = {
  name: "Ahmed"
};

function introduce(age, city) {
  console.log(
    `My name is ${this.name}, I am ${age} years old and I live in ${city}`
  );
}

introduce.call(person, 22, "Lahore");

//Example 3
const user1 = {
  name: "Ali",
  age: 20
};

const user2 = {
  name: "Sara",
  age: 25
};

function showUser(city) {
  console.log(`${this.name} is ${this.age} years old and lives in ${city}`);
}

showUser.call(user1, "Lahore");
showUser.call(user2, "Karachi");
