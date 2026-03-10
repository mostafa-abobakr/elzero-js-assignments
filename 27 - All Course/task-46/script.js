// Task 46
let nums = [10, -20, 300, 50, 100, -50];

// let maxNumber=Math.max(...nums)

// let maxNumber=nums.sort((a,b)=>b-a)[0]

let maxNumber = nums.reduce((a, b) => a > b ? a : b)
console.log(maxNumber); // 300
