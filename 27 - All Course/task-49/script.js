// Task 49
function createStars(num) {
    let stars = "";

    for (let i = 1; i <= num; i++) {
        stars += "*".repeat(2 * i - 1) + "\n";
    }

    for (let i = num - 1; i >= 1; i--) {
        stars += "*".repeat(2 * i - 1) + "\n";
    }

    return stars;
}

console.log(createStars(3));

Output Needed
*
***
*****
***
*

console.log(createStars(7));

// Output Needed
// *
// ***
// *****
// *******
// *********
// ***********
// *************
// ***********
// *********
// *******
// *****
// ***
// *
