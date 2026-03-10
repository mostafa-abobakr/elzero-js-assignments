// Problem 5

// function removeCharFrom(word, c) {
//     return word.split("").filter(el => el.toLowerCase()!==c.toLowerCase()).join("")
// }

function removeCharFrom(word, c) {
  let chars = word.split("");
  let arr = [];
  for (let i = 0; i < chars.length; i++) {
    if (chars[i].toLowerCase() !== c.toLowerCase()) {
      arr.push(chars[i]);
    }
  }
  return arr.join("");
}

console.log(removeCharFrom("ElddzeroD WebDD ddSchool", "d"));
console.log(removeCharFrom("ElxzeroX Web Sxchool", "x"));
console.log(removeCharFrom("Elzero@ Web@@ @@School", "@"));
