// Task 3
let phone = "+(995)-123 (4567)";
let phoneRe = /\+\(\d{3}\)-\d{3}\s\(\d{4}\)/;
console.log(phone.match(phoneRe))
