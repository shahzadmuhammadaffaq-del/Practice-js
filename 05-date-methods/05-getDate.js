// ==========================================
// Date getDate() method - Practice Examples
// ==========================================

// Example 1: Get day of the month
// ==========================================
const date1 = new Date("2024-12-25");
console.log(date1.getDate()); // 25

const date2 = new Date("2024-01-01");
console.log(date2.getDate()); // 1

const date3 = new Date("2024-03-15");
console.log(date3.getDate()); // 15


// Example 2: Get current day of the month
// ==========================================
const today = new Date();
console.log("Today's date:", today.getDate());

const currentDate = new Date();
console.log("Current day of month:", currentDate.getDate());


// Example 3: Get day from different dates
// ==========================================
const dates = [
    new Date("2024-01-01"),  // 1
    new Date("2024-02-29"),  // 29 (leap year)
    new Date("2024-12-31"),  // 31
    new Date("2024-07-04")   // 4
];

dates.forEach(date => {
    console.log(`${date.toDateString()} → Day: ${date.getDate()}`);
});


// Example 4: Extract day from user input
// ==========================================
function getDayOfMonth(dateString) {
    const date = new Date(dateString);
    return date.getDate();
}

console.log("Day:", getDayOfMonth("2024-08-17")); // 17
console.log("Day:", getDayOfMonth("2024-10-31")); // 31
console.log("Day:", getDayOfMonth("2024-05-05")); // 5


