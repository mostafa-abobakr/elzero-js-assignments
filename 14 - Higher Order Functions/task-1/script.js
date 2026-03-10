// Task 1
let mix = [1, 2, 3, "E", 4, "l", "z", "e", "r", 5, "o"];

let letters = mix.map(function (elem) { return isNaN(parseInt(elem)) ? elem :"";}).reduce(function(acc,current){return `${acc}${current}`})
console.log(letters)
// Elzero
