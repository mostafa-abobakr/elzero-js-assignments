// Task 5
let start = performance.now();

for (let i = 1; i < 10000; i++) {
    console.log(i);
}

let end = performance.now();
console.log(`Loop took: ${(end - start).toFixed()} Milliseconds.`);
