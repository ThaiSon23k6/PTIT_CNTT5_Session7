"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Animal {
    name;
    constructor(name) {
        this.name = name;
    }
    printName() {
        console.log(this.name);
    }
}
class Dog extends Animal {
    constructor(name) {
        super(name);
    }
    makeNoise() {
        console.log("Gâu gâu");
    }
}
class Cat extends Animal {
    constructor(name) {
        super(name);
    }
    makeNoise() {
        console.log("Meo Meo");
    }
}
const dog = new Dog("Buddy");
const cat = new Cat("Whiskers");
dog.printName();
dog.makeNoise();
cat.printName();
cat.makeNoise();
