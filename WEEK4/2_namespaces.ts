
namespace university {

    export class Student {

        constructor(
            public name: string,
            public rollNo: number
        ) { }

        display(): void {
            console.log("----- Student Details -----");
            console.log("Name:", this.name);
            console.log("Roll No:", this.rollNo);
        }
    }
}

let student = new university.Student(
    "Anjali",
    101
);

student.display();