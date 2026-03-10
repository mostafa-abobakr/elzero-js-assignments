// Problem 1
function findMissingLetterIn(txt) {
  let text = txt.toLowerCase();
  let start = text.charCodeAt(0);
  for (i = 0; i < text.length; i++) {
    if (text.charCodeAt(i) !== start + i) {
      return String.fromCharCode(start + i);
    }
  }
  return "no missing letters";
}

console.log(findMissingLetterIn("defgi")); // h
console.log(findMissingLetterIn("abcdeghi")); // f
console.log(findMissingLetterIn("xyz")); // No Missing Letter In Sequence
