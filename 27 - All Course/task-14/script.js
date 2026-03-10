// Task 14
function repeatWithRules(word) {
    let reword="";
    for (let i = 0; i < word.length; i++) {
    reword += word[i].repeat(i+1)
    }
    return reword
}

console.log(repeatWithRules("Elzero")); // Ellzzzeeeerrrrroooooo
console.log(repeatWithRules("Hello")); // Heelllllllooooo
