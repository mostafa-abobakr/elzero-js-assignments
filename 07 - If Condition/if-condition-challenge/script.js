// if Condition Challenge//
let a = 10;

if (a < 10) {
  console.log(10);
} else if (a >= 10 && a <= 40) {
  console.log("10 To 40");
} else if (a > 40) {
  console.log("> 40");
} else {
  console.log("Unknown");
}
// Write Previous Condition With Ternary If Syntax
a < 10
  ? console.log(10)
  : a >= 10 && a <= 40
  ? console.log("10 To 40")
  : a > 40
  ? console.log("> 40")
  : console.log("Unknown");

//---------------------------//
let st = "Elzero Web School";

if ((st.length*2).toString() === "34") {
  console.log("Good1");
}

// W Position May Change
if (st[st.indexOf("W")].toLowerCase() === "w") {
  console.log("Good2");
}

if (typeof(st.length) !== "string") {
  console.log("Good3");
}

if (typeof(st.length) === "number") {
  console.log("Good4");
}

if (st.slice(0,6).repeat(2) === "ElzeroElzero") {
  console.log("Good");
}
