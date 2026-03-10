// String Challenge//
let a = "Elzero Web School";

// Include This Method In Your Solution [slice, charAt]
console.log(a.slice(2, 7).charAt(0).toUpperCase() + a.slice(3, 7)); // Zero

// 8 H
console.log(a[13].toUpperCase().repeat(8) ); // HHHHHHHH

// Return Array
console.log(a.split(" ",1)); // ["Elzero"]

// Use Only "substr" Method + Template Literals In Your Solution
console.log(`${a.substr(0,6)} ${a.substr(-6,6)}`); // Elzero School

// Solution Must Be Dynamic Because String May Changes
console.log(`${a.charAt(0).toLowerCase()}${a.substr(1,a.length-2).toUpperCase()}${a[a.length-1]}`); // eLZERO WEB SCHOOl
