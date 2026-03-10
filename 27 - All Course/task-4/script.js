// Task 4
function checkRange(n1, n2, n3, n4, n5) {
    return [n1, n2, n3].every((num) => num >= n4 && num <= n5)
        ? "Yes All Numbers In Range"
        : "Not All Numbers Is In Range";
}

console.log(checkRange(5, 10, 15, 5, 50)); // Yes All Numbers In Range
console.log(checkRange(8, 4, 20, 2, 50)); // Yes All Numbers In Range
console.log(checkRange(10, 15, 20, 5, 18)); // Not All Numbers Is In Range
