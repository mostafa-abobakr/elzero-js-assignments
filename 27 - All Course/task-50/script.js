// Task 50
function createStars(num) {
    let stars = "";
  for (let i = num; i >= 1; i--) {
      stars += `${" ".repeat(num-i)}${"*".repeat(2 * i - 1)}\n`;
    }
    for (let i =  1; i <=num; i++) {
        stars += `${" ".repeat(num-i)}${"*".repeat(2 * i - 1)}\n`;
    }
    return stars;
}

console.log(createStars(6));

// Output Needed
// ***********
//  *********
//   *******
//    *****
//     ***
//      *
//      *
//     ***
//    *****
//   *******
//  *********
// ***********
