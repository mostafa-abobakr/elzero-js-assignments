// Task 29
function customCalc(...nums) {
    let result = [];
    for (let num of nums) {
        if (!isNaN(+num)) result.push(+num);
    }
    console.log(result)
    return result.reduce((acc, cur) => { return acc + cur },0) * result[0] * result.at(-1);
    
};

console.log(customCalc("10", 20, "A", "40", 15));
// 12750 <= (10 + 20 + 40 + 15) * 10 * 15

console.log(customCalc(5, "15", 10, 5, 10));
// 2250 <= (5 + 15 + 10 + 5 + 10) * 5 * 10

console.log(customCalc(30, 5, "C", 10));
// 13500 <= (30 + 5 + 10) * 30 * 10
