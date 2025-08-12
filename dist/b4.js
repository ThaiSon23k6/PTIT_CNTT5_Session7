"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Person {
    name;
    constructor(name) {
        this.name = name;
    }
    displayInfo() {
        console.log(`Name: ${this.name}`);
    }
}
class Student extends Person {
    id;
    constructor(id, name) {
        super(name);
        this.id = id;
    }
    displayInfo() {
        console.log(`ID: ${this.id}`);
        super.displayInfo();
    }
}
class Teacher extends Person {
    subject;
    constructor(name, subject) {
        super(name);
        this.subject = subject;
    }
    displayInfo() {
        super.displayInfo();
        console.log(`Subject: ${this.subject}`);
    }
}
const student = new Student("S24Utr", "San Yong");
const teacher = new Teacher("Sam Mank", "Kỹ Thuật");
student.displayInfo();
teacher.displayInfo();
