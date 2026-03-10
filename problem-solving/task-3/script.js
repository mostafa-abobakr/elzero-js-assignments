// Problem 3

function longestWordIn(sentence) {
  return sentence
    .split(" ")
    .reduce((longest, current) =>
      longest.length > current.length ? longest : current,
    );
}

console.log(longestWordIn("hamda waa meny abcdefg"));
