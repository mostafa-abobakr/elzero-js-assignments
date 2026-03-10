// Task 3
let myString = "Hello Elzero Web School @ We Love Programming@ @#!@#$%%^&*";

// Output Needed
("Hello Elzero Web School @ We Love Programming");

console.log(
    myString.slice(0, myString.indexOf("@", myString.indexOf("@") + 1))
);
