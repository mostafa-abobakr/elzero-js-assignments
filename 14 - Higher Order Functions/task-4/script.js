// Task 4
let numsAndStrings = [1, 10, -10, -20, 5, "A", 3, "B", "C"];

let negative = numsAndStrings.filter((ele) => !isNaN(ele)).map(ele => -ele);
console.log(negative);
// [-1, -10, 10, 20, -5, -3]
