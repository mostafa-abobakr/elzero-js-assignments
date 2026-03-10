// Task 1
let today = new Date();
let bd = new Date("2004 8 18")

let seconds = (today - bd) / 1000; // Number Of Seconds
console.log(`Seconds ${seconds.toFixed()}`);

let minutes = seconds / 60; // Number Of Minutes
console.log(`Minutes ${minutes.toFixed()}`);

let hours = minutes / 60; // Number Of Hours
console.log(`Hours ${hours.toFixed()}`);

let days = hours / 24; // Number Of Days
console.log(`Days ${days.toFixed()}`);

let months = days / 30; // Number Of Days
console.log(`Months ${months.toFixed()}`);

let years = days / 365; // Number Of Years
console.log(`Years ${years.toFixed()}`);
