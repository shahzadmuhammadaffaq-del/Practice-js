//Example 1
const timestamp = Date.now();

console.log(timestamp);
//Example 2
const startTime = Date.now();

console.log("Start time:", startTime);

//Example 3
const start = Date.now();

// Some task
for (let i = 0; i < 1000000; i++) {
  // doing something
}

const end = Date.now();

const timeTaken = end - start;

console.log("Time taken:", timeTaken, "milliseconds");