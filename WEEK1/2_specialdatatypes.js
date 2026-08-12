"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// any
let value = 100;
console.log("Any value:", value);
value = "TypeScript";
console.log("Any value:", value);
value = true;
console.log("Any value:", value);
// unknown
let data = "Hello TypeScript";
if (typeof data === "string") {
    console.log("Unknown value:", data);
    console.log("Uppercase:", data.toUpperCase());
}
data = 50;
if (typeof data === "number") {
    console.log("Number value:", data);
    console.log("After addition:", data + 10);
}
// void
function displayMessage() {
    console.log("This function does not return any value.");
}
displayMessage();
function welcome(name) {
    console.log("Welcome", name);
}
welcome("Nandini");
