//Example 1
const now = new Date();

const seconds = now.getSeconds();

console.log(seconds);
// Example 2:
const sampleDate = new Date("2026-08-18T15:30:45");

console.log(sampleDate.getSeconds());
// Example 3    
const eventDate = new Date("2026-08-18T18:25:40");

const hours = eventDate.getHours();
const minutes = eventDate.getMinutes();
const eventSeconds = eventDate.getSeconds();

console.log(hours + ":" + minutes + ":" + eventSeconds);