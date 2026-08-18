//Example 1
const firstJsonData = '{"name":"Ali","age":20}';

const firstUser = JSON.parse(firstJsonData);

console.log(firstUser);
console.log(firstUser.name);
//Example 2
const secondJsonData = '{"name":"Sara","skills":["HTML","CSS","JavaScript"]}';

const secondUser = JSON.parse(secondJsonData);

console.log(secondUser.name);
console.log(secondUser.skills);
console.log(secondUser.skills[2]);
//Example 3
const thirdJsonData = '{"name":"Ahmed","address":{"city":"Lahore","country":"Pakistan"}}';

const thirdUser = JSON.parse(thirdJsonData);

console.log(thirdUser.name);
console.log(thirdUser.address.city);
console.log(thirdUser.address.country);