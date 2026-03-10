//Array Challenge

let zero = 0;

let counter = 3;

let my = ["Ahmed", "Mazero", "Elham", "Osama", "Gamal", "Ameer"];

my.reverse();

console.log(my.slice(counter - true)); // ["Osama", "Elham", "Mazero", "Ahmed"];

console.log(my.slice(counter, -true)); // ["Elham", "Mazero"]

console.log(
  my[counter].slice(zero, counter - true) +
    my[counter + true].slice(counter - true),
); // "Elzero"

console.log(my[zero][counter + true] + my[counter - true][zero]); // "rO"
