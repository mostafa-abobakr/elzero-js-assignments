// Task 1
class Car {
    constructor(name, model, price) {
      this.n = name;
      this.m = model;
      this.p = price;
    }
    run() {
       return "Car Is Running Now"; 
    }
    stop() {
        return "Car Is Stopped";
    }
}

let car1 = new Car("bmw", "2025", 15000000);
let car2 = new Car("mg", "2022", 1500000);
let car3 = new Car("honda", "2026", 25000000);

console.log(
    `Car One Name Is ${car2.n} And Model Is ${car2.m} And Price Is ${car2.p}`
);

console.log(car1.run());
