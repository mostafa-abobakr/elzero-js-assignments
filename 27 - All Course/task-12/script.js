// Task 12
let names = ["Osso", "Aola", "Essa", "Igaa", "Daad", "Roor"];
let result = [];

for (let name of names) {
    if (name[0].toUpperCase() === name.at(-1).toUpperCase()) {
        result.push(name);
    }
}

result = names.filter(name =>
    (name[0].toUpperCase() === name.at(-1).toUpperCase()))

console.log(result); // ['Osso', 'Aola', 'Daad', 'Roor']
