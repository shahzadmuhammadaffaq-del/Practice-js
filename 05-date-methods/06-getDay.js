// ==========================================
// Date getDay() method - Practice Examples
// ==========================================

// Example 1: Get day of the week (0-6)
// ==========================================
const date1 = new Date("2024-12-25");
console.log(date1.getDay()); // 3 (Wednesday)

const date2 = new Date("2024-01-01");
console.log(date2.getDay()); // 1 (Monday)

const date3 = new Date("2024-03-17");
console.log(date3.getDay()); // 0 (Sunday)


// Example 2: Get day name from number
// ==========================================
function getDayName(date) {
    const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    return days[date.getDay()];
}

const today = new Date();
console.log("Today is:", getDayName(today)); // e.g., "Tuesday"

const christmas = new Date("2024-12-25");
console.log("Christmas is on:", getDayName(christmas)); // "Wednesday"


// Example 3: Check if it's weekend
// ==========================================
function isWeekend(date) {
    const day = date.getDay();
    return day === 0 || day === 6; // Sunday=0, Saturday=6
}

const date4 = new Date("2024-12-21"); // Saturday
const date5 = new Date("2024-12-23"); // Monday

console.log(isWeekend(date4)); // true (Saturday)
console.log(isWeekend(date5)); // false (Monday)


// Example 4: Get day of week from different dates
// ==========================================
const dates = [
    new Date("2024-01-01"),  // Monday
    new Date("2024-02-14"),  // Wednesday
    new Date("2024-07-04"),  // Thursday
    new Date("2024-12-31")   // Tuesday
];

dates.forEach(date => {
    const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    console.log(`${date.toDateString()} → ${days[date.getDay()]}`);
});


