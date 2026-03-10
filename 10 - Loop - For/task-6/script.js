// Task 6
let start = 0;
let swappedName = "elZerO";
let result = [];
for (let i = start; i < swappedName.length; i++) {
    swappedName[i] === swappedName[i].toLowerCase()
      ? result.push(swappedName[i].toUpperCase())
      : result.push(swappedName[i].toLowerCase());
}
console.log(result.join(""))
Output
("ELzERo");
