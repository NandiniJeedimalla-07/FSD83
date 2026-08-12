

// any
let value: any = 100;
console.log("Any value:", value);

value = "TypeScript";
console.log("Any value:", value);

value = true;
console.log("Any value:", value);


// unknown
let data: unknown = "Hello TypeScript";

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
function displayMessage(): void {
    console.log("This function does not return any value.");
}

displayMessage();

function welcome(name: string): void {
    console.log("Welcome", name);
}

welcome("Nandini");