// ==========================================
// Array pop() method
// ==========================================

// pop()
// Removes the LAST element from an array
// Returns: The removed element
// Modifies: Original array
// Reduces array length by 1


// Example 1: Basic usage - Removing single elements
// ==========================================

const fruits = ["apple", "banana", "orange", "grape", "mango"];

console.log("Before pop:", fruits); // ["apple", "banana", "orange", "grape", "mango"]
console.log("Length before:", fruits.length); // 5

// Remove the last element
const removed1 = fruits.pop();
console.log("Removed element:", removed1); // "mango"
console.log("After pop:", fruits); // ["apple", "banana", "orange", "grape"]
console.log("Length after:", fruits.length); // 4

// Remove another element
const removed2 = fruits.pop();
console.log("Removed element:", removed2); // "grape"
console.log("After pop:", fruits); // ["apple", "banana", "orange"]

// Remove until empty
fruits.pop(); // removes "orange"
fruits.pop(); // removes "banana"
fruits.pop(); // removes "apple"

console.log("Empty array:", fruits); // []
console.log("Length:", fruits.length); // 0

// Pop from empty array returns undefined
const empty = [];
const result = empty.pop();
console.log("Pop from empty array:", result); // undefined


// Example 2: Using pop() with stack (LIFO - Last In First Out)
// ==========================================

// Stack is like a pile of plates - last one placed is first one removed
const stack = [];

// Push items onto stack
stack.push("Task 1");
stack.push("Task 2");
stack.push("Task 3");
console.log("Stack after pushes:", stack); // ["Task 1", "Task 2", "Task 3"]

// Pop items from stack (LIFO)
const lastTask = stack.pop();
console.log("Completed:", lastTask); // "Task 3"
console.log("Stack after pop:", stack); // ["Task 1", "Task 2"]

// Continue popping
stack.pop(); // removes "Task 2"
stack.pop(); // removes "Task 1"
console.log("Empty stack:", stack); // []

// Real-world example: Undo functionality
const history = [];

function performAction(action) {
    history.push(action);
    console.log(`✅ Performed: ${action}`);
}

function undo() {
    if (history.length === 0) {
        console.log("⚠️ Nothing to undo");
        return;
    }
    const lastAction = history.pop();
    console.log(`↩️ Undone: ${lastAction}`);
}

performAction("Type 'Hello'");
performAction("Bold text");
performAction("Add image");
console.log("History:", history); // ["Type 'Hello'", "Bold text", "Add image"]

undo(); // Undone: Add image
undo(); // Undone: Bold text
console.log("History after undo:", history); // ["Type 'Hello'"]


// Example 3: Real-world applications
// ==========================================

// 1. Processing a queue of items (last item processed first)
const pendingTasks = ["Email", "Report", "Meeting", "Coding"];

console.log("Pending tasks:", pendingTasks);

while (pendingTasks.length > 0) {
    const task = pendingTasks.pop();
    console.log(`Processing: ${task} (${pendingTasks.length} tasks remaining)`);
}
console.log("All tasks completed!");

// 2. Removing last item from shopping cart
const cart = ["Laptop", "Mouse", "Keyboard", "Monitor", "Headphones"];
console.log("Cart:", cart);

// User wants to remove last item (Headphones)
const removedItem = cart.pop();
console.log(`Removed from cart: ${removedItem}`);
console.log("Updated cart:", cart);

// Remove another item
cart.pop(); // removes Monitor
console.log("After removing another item:", cart);

// 3. Getting the last element of an array
const numbers = [10, 20, 30, 40, 50];

// Using pop() removes it
const lastNumber = numbers.pop();
console.log("Last number (removed):", lastNumber); // 50
console.log("Array after pop:", numbers); // [10, 20, 30, 40]

// Alternative: Without removing
const last = numbers[numbers.length - 1];
console.log("Last element (without removing):", last); // 40

// 4. Reversing using pop()
const original = [1, 2, 3, 4, 5];
const reversed = [];

console.log("Original:", original);

while (original.length > 0) {
    reversed.push(original.pop());
}

console.log("Reversed:", reversed); // [5, 4, 3, 2, 1]
console.log("Original (now empty):", original); // []


// Example 4: pop() with different data types
// ==========================================

// 1. Removing objects
const users = [
    { name: "Ali", age: 25 },
    { name: "Sara", age: 30 },
    { name: "Ahmed", age: 28 }
];

console.log("Users:", users);

const removedUser = users.pop();
console.log("Removed user:", removedUser); // {name: "Ahmed", age: 28}
console.log("Remaining users:", users); // [{name: "Ali", age: 25}, {name: "Sara", age: 30}]

// 2. Removing nested arrays
const matrix = [[1, 2], [3, 4], [5, 6]];
const removedRow = matrix.pop();
console.log("Removed row:", removedRow); // [5, 6]
console.log("Matrix:", matrix); // [[1, 2], [3, 4]]

// 3. Removing mixed data types
const mixed = ["Hello", 42, true, { key: "value" }, [1, 2, 3]];
const lastElement = mixed.pop();
console.log("Last element:", lastElement); // [1, 2, 3]
console.log("Mixed after pop:", mixed); // ["Hello", 42, true, {key: "value"}]


// ==========================================
// BONUS: Using pop() in functions
// ==========================================

// Function to remove last element and display
function removeLastItem(arr) {
    if (arr.length === 0) {
        console.log("Array is empty!");
        return undefined;
    }
    const removed = arr.pop();
    console.log(`✅ Removed: ${removed}`);
    console.log(`📊 Remaining: [${arr}]`);
    return removed;
}

const items = ["Apple", "Banana", "Cherry"];
removeLastItem(items); // Removed: Cherry, Remaining: [Apple, Banana]
removeLastItem(items); // Removed: Banana, Remaining: [Apple]
removeLastItem(items); // Removed: Apple, Remaining: []
removeLastItem(items); // Array is empty!

// Function to get and remove last element
function getLastAndRemove(arr) {
    return arr.pop();
}

const colors2 = ["Red", "Green", "Blue"];
const lastColor = getLastAndRemove(colors2);
console.log("Last color:", lastColor); // Blue
console.log("Colors:", colors2); // ["Red", "Green"]


// ==========================================
// COMPARISON: pop() vs other methods
// ==========================================

const arr = [1, 2, 3, 4, 5];

// pop() - removes from END
const popped = arr.pop();
console.log("pop():", popped, "→", arr); // 5 → [1, 2, 3, 4]

// shift() - removes from START
const shifted = arr.shift();
console.log("shift():", shifted, "→", arr); // 1 → [2, 3, 4]

// splice() - removes from ANYWHERE
const spliced = arr.splice(1, 1);
console.log("splice():", spliced, "→", arr); // [3] → [2, 4]


// ==========================================
// KEY POINTS TO REMEMBER
// ==========================================

// 1. pop() modifies the original array
const arr1 = [1, 2, 3];
arr1.pop();
console.log(arr1); // [1, 2] - Original changed

// 2. pop() returns the removed element, NOT the array
const removed = [10, 20, 30].pop();
console.log(removed); // 30 (the removed element)
console.log(typeof removed); // "number"

// 3. pop() reduces array length by 1
const arr2 = [1, 2, 3, 4];
console.log("Length before:", arr2.length); // 4
arr2.pop();
console.log("Length after:", arr2.length); // 3

// 4. pop() on empty array returns undefined
const empty2 = [];
const result2 = empty2.pop();
console.log(result2); // undefined

// 5. pop() works with any data type
const mixed2 = ["text", 100, true, {name: "John"}];
const removed2 = mixed2.pop();
console.log(removed2); // {name: "John"}


// ==========================================
// PRACTICE EXERCISES
// ==========================================

// Exercise 1: Remove the last three elements from an array
const letters = ["A", "B", "C", "D", "E"];
letters.pop(); // removes E
letters.pop(); // removes D
letters.pop(); // removes C
console.log("Exercise 1:", letters); // ["A", "B"]

// Exercise 2: Use pop() in a loop to remove all elements
const nums = [1, 2, 3, 4, 5];
while (nums.length > 0) {
    console.log(`Removing: ${nums.pop()}`);
}
console.log("Exercise 2 - Empty:", nums); // []

// Exercise 3: Get last item without modifying array
const scores2 = [85, 92, 78, 96];
const lastScore = scores2[scores2.length - 1];
console.log("Exercise 3 - Last score:", lastScore); // 96
console.log("Original array:", scores2); // [85, 92, 78, 96] - unchanged

// Exercise 4: Simulate a browser back button (history)
const pages = ["Home", "About", "Services", "Contact"];
console.log("Current page:", pages[pages.length - 1]);

function goBack() {
    if (pages.length > 1) {
        const currentPage = pages.pop();
        console.log(`↩️ Going back from ${currentPage} to ${pages[pages.length - 1]}`);
        return pages[pages.length - 1];
    } else {
        console.log("⚠️ Can't go back - no previous page");
        return pages[0];
    }
}

goBack(); // Going back from Contact to Services
goBack(); // Going back from Services to About
goBack(); // Going back from About to Home
goBack(); // Can't go back - no previous page