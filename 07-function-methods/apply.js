//Example 1
const person = {
  name: "Ali"
};

function greet(age) {
  console.log(`My name is ${this.name} and I am ${age} years old.`);
}

greet.apply(person, [20]);
//Example 2
const student = {
  name: "Ahmed"
};

function introduce(age, city) {
  console.log(
    `${this.name} is ${age} years old and lives in ${city}.`
  );
}

introduce.apply(student, [22, "Lahore"]);
//Example 3
const user1 = {
  name: "Ali",
  age: 20
};

const user2 = {
  name: "Sara",
  age: 25
};

function showUser(city, profession) {
  console.log(
    `${this.name} is ${this.age} years old, lives in ${city}, and is a ${profession}.`
  );
}

showUser.apply(user1, ["Lahore", "Developer"]);
showUser.apply(user2, ["Karachi", "Designer"]);