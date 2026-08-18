//Example 1
const person = {
  name: "Ali"
};

function greet() {
  console.log(`Hello, my name is ${this.name}`);
}

const newGreet = greet.bind(person);

newGreet();
//Example 2
const student = {
  name: "Ahmed"
};

function introduce(age, city) {
  console.log(
    `${this.name} is ${age} years old and lives in ${city}.`
  );
}

const studentInfo = introduce.bind(student, 22, "Lahore");

studentInfo();
//Example 3
const sara = {
  name: "Sara"
};

function introducePerson(age, city, profession) {
  console.log(
    `${this.name} is ${age} years old, lives in ${city}, and is a ${profession}.`
  );
}

const saraInfo = introducePerson.bind(sara, 25);

saraInfo("Karachi", "Designer");