// Task 1
let mySet = new Set([10]);
mySet.add(20);
mySet.add(mySet.size);
console.log(mySet);
console.log([...mySet][mySet.size - 1]);
console.log("#".repeat(50));
