// Problem 4
function removeDuplicateWordsFrom(sentence) {
  return [...new Set(sentence.split(" "))].join(" ");
}
console.log(removeDuplicateWordsFrom("Hello Elzero Web Web Hello School"));
