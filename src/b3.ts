abstract class Animal {
    public name: string;
    constructor(name: string){
        this.name = name;
    }
    abstract makeNoise(): void;
    printName(): void {
        console.log(this.name);
    }
}

class Dog extends Animal {
    constructor(name: string){
        super(name);
    }
    makeNoise(): void {
        console.log("Gâu gâu");
    }
}

class Cat extends Animal {
    constructor(name:string){
        super(name);
    }
    makeNoise(): void {
        console.log("Meo Meo");
    }
}

const dog = new Dog("Buddy");
const cat = new Cat("Whiskers");

dog.printName();
dog.makeNoise();

cat.printName();
cat.makeNoise();