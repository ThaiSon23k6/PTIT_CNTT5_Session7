"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Vehicle {
    name;
    speed;
    id;
    constructor(name, speed, id) {
        this.name = name;
        this.speed = speed;
        this.id = id;
    }
    slowDown(a) {
        this.speed -= a;
        if (this.speed < 0) {
            this.speed = 0;
        }
    }
    speedUp(b) {
        this.speed += b;
    }
    showSpeed() {
        console.log(`Tốc độ hiện tại: ${this.speed} km/h`);
    }
}
class Bicycle extends Vehicle {
    gear; // số bánh răng
    constructor(name, speed, id, gear) {
        super(name, speed, id);
        this.gear = gear;
    }
    showInfo() {
        console.log(`Mã định danh phương tiện: ${this.id},
            Thông tin xe đạp: ${this.name},
            Tốc độ: ${this.speed} km/h,
            Số bánh răng: ${this.gear}`);
    }
}
const bicycle = new Bicycle("Xe đạp thể thao", 20, "BIC123", 18);
bicycle.speedUp(10);
bicycle.showInfo();
bicycle.slowDown(5);
bicycle.showInfo();
