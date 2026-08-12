"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var university;
(function (university) {
    class Student {
        name;
        rollNo;
        constructor(name, rollNo) {
            this.name = name;
            this.rollNo = rollNo;
        }
        display() {
            console.log("----- Student Details -----");
            console.log("Name:", this.name);
            console.log("Roll No:", this.rollNo);
        }
    }
    university.Student = Student;
})(university || (university = {}));
let student = new university.Student("Anjali", 101);
student.display();
