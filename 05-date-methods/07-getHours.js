//Example 1
const now = new Date();

const hour = now.getHours();

console.log(hour);

// Example 2:
const sampleDate = new Date("2026-08-18T15:30:00");

console.log(sampleDate.getHours());

//Example 3
const meetingDate = new Date("2026-08-18T18:30:00");

const meetingHour = meetingDate.getHours();

if (meetingHour >= 12) {
  console.log("PM");
} else {
  console.log("AM");
}