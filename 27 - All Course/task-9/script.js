// Task 9
function swapEveryTwoChars(word) {
    let swapped=""
  for (let i = 0; i < word.length; i++) {
      if (i % 2 == 0) {
          if (word[i].toUpperCase() == word[i])
              swapped+=word[i].toLowerCase();
          else swapped+=word[i].toUpperCase();
      } else swapped+=word[i];
    }
    return swapped;
}


console.log(swapEveryTwoChars("elZeRo")); // Elzero
console.log(swapEveryTwoChars("heLlO")); // Hello
