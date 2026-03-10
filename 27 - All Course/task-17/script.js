// Task 17
function formatName(theName) {
    return theName
        .split(" ")
        .map((name, index) =>
            index == 0 ? name[0].toUpperCase() : name[0].toLowerCase()
        )
        .join(".");
    
}
console.log(formatName("Osama Elzero")); // O.e
console.log(formatName("Elzero Web School")); // E.w.s
