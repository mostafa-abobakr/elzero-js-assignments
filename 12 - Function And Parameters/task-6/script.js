// Task 6
function multiply(...numbers) {
    result = 1;
    for (let i = 0; i < numbers.length; i++) {
        if (typeof (numbers[i]) === "number") result *= parseInt(numbers[i]);
    }
    console.log(`Output => ${result}`);
}
multiply(10, 20); // 200
multiply("A", 10, 30); // 300
multiply(100.5, 10, "B"); // 1000
multiply(100.5, 10, 20, 30, 40, 50, 10, "A", false, 25);
