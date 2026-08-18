//Example 1
const now = new Date();

const timestamp = now.getTime();

console.log(timestamp);
// Example 2:
const date = new Date("2026-08-18");

console.log(date.getTime());
// Example 3
const start = new Date("2026-08-18T10:00:00");
const end = new Date("2026-08-18T11:30:00");

const difference = end.getTime() - start.getTime();

const minutes = difference / (1000 * 60);

console.log("Difference:", minutes, "minutes");