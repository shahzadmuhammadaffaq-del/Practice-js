// ==========================================
// String endsWith() method
// ==========================================

// endsWith(searchString, length)
// It checks if a string ends with specified characters
// Returns: true or false (boolean)


// Example 1: Basic usage - Check if string ends with specific word/character
// ==========================================
const sentence = "JavaScript is awesome";

console.log(sentence.endsWith("awesome"));    // true
console.log(sentence.endsWith("some"));       // true (ends with "some")
console.log(sentence.endsWith("Awesome"));    // false (case-sensitive)
console.log(sentence.endsWith("is"));         // false

// Case-insensitive check
const lowerSentence = sentence.toLowerCase();
console.log(lowerSentence.endsWith("awesome")); // true


// Example 2: Check file extensions and URLs
// ==========================================
const filename = "document.pdf";
const image = "photo.jpg";
const video = "video.mp4";
const url = "https://www.google.com";

console.log(filename.endsWith(".pdf"));   // true
console.log(image.endsWith(".jpg"));      // true
console.log(video.endsWith(".mp4"));      // true
console.log(filename.endsWith(".doc"));   // false

// Practical: Validate file type
if (filename.endsWith(".pdf")) {
    console.log("This is a PDF document");
} else if (filename.endsWith(".jpg") || filename.endsWith(".png")) {
    console.log("This is an image");
}

// Check URL protocol
console.log(url.endsWith(".com"));   // true
console.log(url.endsWith(".org"));   // false


// Example 3: Using length parameter (check only first N characters)
// ==========================================
const message = "Hello World! Welcome to JavaScript";

// Check if first 11 characters end with "World"
console.log(message.endsWith("World", 11));   // true (checks "Hello World")
console.log(message.endsWith("Hello", 5));    // true (checks "Hello")
console.log(message.endsWith("!", 12));       // true (checks "Hello World!")

// Practical: Check first word only
const greeting = "Hello John Doe";
console.log(greeting.endsWith("Hello", 5));   // true
console.log(greeting.endsWith("John", 10));   // true (checks "Hello John")


// Example 4: Real-world applications
// ==========================================

// 1. Filter files by extension
const files = ["report.pdf", "image.jpg", "data.csv", "notes.txt", "photo.png"];

const pdfFiles = files.filter(file => file.endsWith(".pdf"));
const imageFiles = files.filter(file => file.endsWith(".jpg") || file.endsWith(".png"));

console.log("PDF files:", pdfFiles);     // ["report.pdf"]
console.log("Image files:", imageFiles); // ["image.jpg", "photo.png"]

// 2. Check email domain
const emails = ["user@gmail.com", "admin@yahoo.com", "test@outlook.com"];

const gmailUsers = emails.filter(email => email.endsWith("@gmail.com"));
console.log("Gmail users:", gmailUsers); // ["user@gmail.com"]

// 3. Check if string ends with punctuation
const sentences = ["Hello World!", "How are you?", "Goodbye"];

sentences.forEach(s => {
    if (s.endsWith("!")) {
        console.log(s, "→ Excited tone");
    } else if (s.endsWith("?")) {
        console.log(s, "→ Question");
    } else {
        console.log(s, "→ Statement");
    }
});

// 4. Validate file upload
const uploadedFile = "myphoto.jpg";
const allowedExtensions = [".jpg", ".png", ".gif"];

const isValid = allowedExtensions.some(ext => uploadedFile.endsWith(ext));
console.log("Is file valid?", isValid); // true

// 5. Check if string ends with a specific word
const productCode = "PRD-2024-001";
console.log(productCode.endsWith("001")); // true
console.log(productCode.endsWith("002")); // false


// ==========================================
// Comparison with other methods
// ==========================================

const text = "Hello World";

console.log(text.startsWith("Hello")); // true (checks start)
console.log(text.endsWith("World"));   // true (checks end)
console.log(text.includes("lo Wo"));   // true (checks anywhere)

// ==========================================
// Multiple checks in one line
// ==========================================

const fileName = "document.pdf";

// Check multiple extensions
const isDocument = fileName.endsWith(".pdf") || 
                   fileName.endsWith(".doc") || 
                   fileName.endsWith(".txt");

console.log("Is document?", isDocument); // true


// ==========================================
// Key Points
// ==========================================

// 1. Case-sensitive
console.log("JavaScript".endsWith("script")); // false
console.log("JavaScript".endsWith("Script")); // false

// 2. Returns boolean (true/false)
const result = "Hello".endsWith("lo");
console.log(typeof result); // "boolean"

// 3. Length parameter is optional (default is full string length)
console.log("Hello World".endsWith("World", 11));  // true
console.log("Hello World".endsWith("Hello", 5));   // true

// 4. Empty string always returns true
console.log("Hello".endsWith("")); // true
console.log("".endsWith(""));      // true

// 5. Can check for single character
console.log("Hello!".endsWith("!")); // true
console.log("Hello.".endsWith("?")); // false