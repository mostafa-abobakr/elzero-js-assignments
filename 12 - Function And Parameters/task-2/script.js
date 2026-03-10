// Task 2
function calculate(firstNum, secondNum, operation = "add") {
    if (secondNum === undefined || firstNum === undefined) {
        console.log("Second Number Not Found");
    } else {
        switch (operation) {
            case "subtract":
                console.log(firstNum - secondNum);
                break;

            case "multiply":
                console.log(firstNum * secondNum);
                break;

            case "add":
                console.log(firstNum + secondNum);
                break;
        }
    }
}

// Needed Output
calculate(20); // Second Number Not Found
calculate(20, 30); // 50
calculate(20, 30, "add"); // 50
calculate(20, 30, "subtract"); // -10
calculate(20, 30, "multiply"); // 600
