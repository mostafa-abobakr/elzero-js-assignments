// Task 3
let date3 = new Date();
date3.setDate(0)
console.log(date3)

let Months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
];

console.log(`Previous Month Is ${Months[date3.getMonth()]} And Last Day Is ${date3.getDate()}`);
