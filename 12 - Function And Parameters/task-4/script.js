// Task 4
function checkStatus(a, b, c) {
    let inputs = [a, b, c];
    let age, name, hire;
    for (let i = 0; i < inputs.length; i++) {
        typeof inputs[i] === "string"
          ? (name = inputs[i])
          : typeof inputs[i] === "number"
          ? (age = inputs[i])
          : typeof inputs[i] === "boolean" && inputs[i] === true
          ? (hire = "You Are Available For Hire")
          : typeof inputs[i] === "boolean" && inputs[i] === false
          ? (hire = "You Are Not Available For Hire")
          : console.log("Invalid data Input");
    }
    console.log(`Hello ${name}, Your Age Is ${age}, ${hire}`);

}

// Solution By Osama Elzero
// function checkStatus(a, b, c) {
//   const params = [a, b, c];
//   const name = params.find((item) => typeof item === "string");
//   const age = params.find((item) => typeof item === "number");
//   const status = params.find((item) => typeof item === "boolean");
//   return `Hello ${name}, Your Age Is ${age}, You Are ${
//     status ? "Available" : "Not Available"
//   } For Hire`;
// }

// Needed Output
checkStatus("Osama", 38, true); // "Hello Osama, Your Age Is 38, You Are Available For Hire"
checkStatus(38, "Osama", true); // "Hello Osama, Your Age Is 38, You Are Available For Hire"
checkStatus(true, 38, "Osama"); // "Hello Osama, Your Age Is 38, You Are Available For Hire"
checkStatus(false, "Osama", 38); // "Hello Osama, Your Age Is 38, You Are Not Available For Hire"
