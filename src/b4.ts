abstract class Person {
  public name: string;
  constructor(name: string) {
    this.name = name;
  }
  displayInfo(): void {
    console.log(`Name: ${this.name}`);
  }
}

class Student extends Person {
  id: string;
  constructor(id: string, name: string) {
    super(name);
    this.id = id;
  }

  displayInfo(): void {
    console.log(`ID: ${this.id}`);
    super.displayInfo();
  }
}

class Teacher extends Person {
  subject: string;
  constructor(name: string, subject: string) {
    super(name);
    this.subject = subject;
  }

  displayInfo(): void {
    super.displayInfo();
    console.log(`Subject: ${this.subject}`);
  }
}

const student = new Student("S24Utr", "San Yong");
const teacher = new Teacher("Sam Mank", "Kỹ Thuật");

student.displayInfo();
teacher.displayInfo();
