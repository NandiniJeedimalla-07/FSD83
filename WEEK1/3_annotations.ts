

let studentname: string = "Nandini";
let rollNo: number = 83;
let marks: number = 85;
let passed: boolean = true;

function displayStudent(
    name: string,
    roll: number,
    marksObtained: number,
    result: boolean
): void {

    console.log("----- Student Details -----");
    console.log("Name:", name);
    console.log("Roll Number:", roll);
    console.log("Marks:", marksObtained);
    console.log("Passed:", result);
}

displayStudent(
    studentname,
    rollNo,
    marks,
    passed
);


// Function with a return type

function calculatePercentage(
    marks: number,
    total: number
): number {

    return (marks / total) * 100;
}

let percentage: number = calculatePercentage(85, 100);

console.log("Percentage:", percentage + "%");