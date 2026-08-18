//Example 1
const now = new Date();

const currentMilliseconds = now.getMilliseconds();

console.log(currentMilliseconds);
// Example 2:
const sampleDate = new Date("2026-08-18T15:30:45.789");

console.log(sampleDate.getMilliseconds());
// Example 3
const eventDate = new Date("2026-08-18T18:25:40.350");

const seconds = eventDate.getSeconds();
const eventMilliseconds = eventDate.getMilliseconds();

console.log("Seconds:", seconds);
console.log("Milliseconds:", eventMilliseconds);

