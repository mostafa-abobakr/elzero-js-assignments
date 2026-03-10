// Task 5
let friends = ["Ahmed", "Sayed", "Eman", "Mahmoud", "Ameer", "Osama", "Sameh"];
let letter = "a";
let counter = +true;

for (let i = letter.length; i <friends.length; i++) {
    if (friends[i][+false] === letter.toUpperCase())
    {
        continue;
    }
    else console.log(`("${counter++} => ${friends[i]}")`);
}
// Output
// ("1 => Sayed");
// ("2 => Eman");
// ("3 => Mahmoud");
// ("4 => Osama");
// ("5 => Sameh");
