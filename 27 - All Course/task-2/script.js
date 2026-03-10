// Task 2
function addEl(str) {
    if (str === "") {
        return str;
    } else if (/^El/.test(str)) {
        return str;
    } else {
        return "El" + str;
    }
}

console.log(addEl("")); // ""
console.log(addEl("Elzero")); // Elzero
console.log(addEl("zero")); // Elzero
