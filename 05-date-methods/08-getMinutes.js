//Example 1
const now = new Date();

const minutes = now.getMinutes();

console.log(minutes);
// Example 2:
const sampleDate = new Date("2026-08-18T15:35:00");

console.log(sampleDate.getMinutes());
// Example 3
const meetingDate = new Date("2026-08-18T18:25:00");

const hours = meetingDate.getHours();
const meetingMinutes = meetingDate.getMinutes();

console.log("Time:", hours + ":" + meetingMinutes);