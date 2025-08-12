class Vehicle {
  protected name: string;
  protected speed: number;
  protected id: string;

  constructor(name: string, speed: number, id: string) {
    this.name = name;
    this.speed = speed;
    this.id = id;
  }

  slowDown(a: number): void {
    this.speed -= a;
    if (this.speed < 0) {
        this.speed = 0;
    }
  }

  speedUp(b: number): void {
    this.speed += b;
  }

  showSpeed(): void  {
    console.log(`Tốc độ hiện tại: ${this.speed} km/h`);
  }
}

class Bicycle extends Vehicle {
    private gear: number // số bánh răng

    constructor(name: string, speed: number, id: string, gear: number) {
        super(name, speed, id);
        this.gear = gear;
    }

    showInfo(): void {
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
