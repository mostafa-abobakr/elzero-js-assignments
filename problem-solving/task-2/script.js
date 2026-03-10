// Problem 2

function convert(n) {
  let nums = n
    .toString()
    .split("")
    .reverse()
    .map((el) => parseInt(el));
  return nums;
}
console.log(convert(564987654)); // [4, 5, 6, 7, 8, 9, 4, 6, 5]
console.log(convert(529132)); // [2, 3, 1, 9, 2, 5]
