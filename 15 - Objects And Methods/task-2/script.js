// Task 2
// Method One
let objMethodOne = {
  property: "plapla",
};

console.log(objMethodOne.property); // "Method One"

// Method Two
let objMethodTwo = new Object({ property: "plapla2" });

console.log(objMethodTwo.property); // "Method Two"

// Method Three
let objMethodThree = Object.create(objMethodOne);

objMethodThree.property = "plapla3";
console.log(objMethodThree.property); // "Method Three"

// Method Four
let objMethodFour = Object.assign({}, { property: "plapla4" });

console.log(objMethodFour.property); // "Method Four"
