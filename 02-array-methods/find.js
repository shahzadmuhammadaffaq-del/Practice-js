//Example 1

let numbers = [5, 8, 12, 20, 25];

let result1 = numbers.find(function (num) {
    return num > 10;
});

console.log(result1);
//Example 2
let names = ["Ali", "Ahmed", "Affaq", "Usman"];

let result2 = names.find(function (name) {
    return name === "Affaq";
});

console.log(result2);
//Example 3
let numbers2 = [3, 7, 9, 12, 15, 18];

let result3 = numbers2.find(function (num) {
    return num % 2 === 0;
});

console.log(result3);
//Example 4
let users = [
    { id: 1, name: "Ali", age: 20 },
    { id: 2, name: "Ahmed", age: 25 },
    { id: 3, name: "Affaq", age: 22 }
];

let result4 = users.find(function (user) {
    return user.id === 3;
});

console.log(result4);