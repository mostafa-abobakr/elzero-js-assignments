// Task 26
let myArr = [10, 10, 20, 20, 10, 30, 50, 20, 10];

console.log([...new Set(myArr)])
console.log(myArr.filter((el, i) => (myArr.indexOf(el) === i)))
    
// Output Needed
[10, 20, 30, 50];
