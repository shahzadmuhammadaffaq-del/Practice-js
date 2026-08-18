//Example 1
const person = {
  greet: function () {
    console.log("Hello!");
  }
};

const user = Object.create(person);

user.name = "Affaq";

console.log(user.name);


user.greet();
//Example 2
const student = Object.create(null);

student.name = "Ali";
student.age = 20;

console.log(student);


console.log(student.name);
//Example 3
const animal = {
  eat: function () {
    console.log("Animal is eating");
  }
};

const dog = Object.create(animal);

dog.name = "Tommy";

console.log(dog.name);


dog.eat();
