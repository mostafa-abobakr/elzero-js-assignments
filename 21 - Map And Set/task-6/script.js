// Task 6
let chars = ["A", "B", "C", 20, "D", "E", 10, 15, 6];
console.log(chars);

let nums = chars.filter((e) => typeof e === "number");
let letters = chars.filter((e) => typeof e === "string");

sortedChars = nums.concat(letters);

console.log(sortedChars);
console.log(sortedChars.copyWithin(0, nums.length, nums.length * 2));
console.log("#".repeat(50));
