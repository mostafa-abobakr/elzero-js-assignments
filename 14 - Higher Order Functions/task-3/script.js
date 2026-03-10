// Task 3
let myArray = ["E", "l", "z", ["e", "r"], "o"];

let rr = myArray.reduce((acc, current) => { console.log(`acc=>${acc}`); console.log(`current=>${current}`); return acc+current;})
console.log(rr)
// Elzero
