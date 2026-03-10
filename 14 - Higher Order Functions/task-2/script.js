// Task 2
let myString = "EElllzzzzzzzeroo";
let Elzero = myString.split("").filter((ele, index) => index == 0 ? ele : myString[index] != myString[index - 1] ? ele : "").join("");
console.log(Elzero);
// Elzero
