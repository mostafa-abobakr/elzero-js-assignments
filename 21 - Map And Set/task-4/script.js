// Task 4
let theNumber = 100020003000;

console.log(
  +Array.from(new Set([...theNumber.toString()]))
    .sort()
    .join(""),
);
console.log("#".repeat(50));
