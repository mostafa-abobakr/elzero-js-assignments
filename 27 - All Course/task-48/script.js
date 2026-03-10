// Task 48
function createStars(num) {
    let stars = "";

    for (let i = 1; i <= num; i++) {
        stars += "*".repeat(2 * i - 1) + "\n";
    }

    return stars;
}

console.log(createStars(8));

// Output Needed
// *
// ***
// *****
// *******
// *********
// ***********
// *************
// ***************
