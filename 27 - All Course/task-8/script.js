// Task 8
let nums = [10, 80, 85, 25, 30, 88, 15];
let goal = 100;

//.1
let dif = 100;
for (let i = 0; i < nums.length; i++){
    if (dif > (goal - nums[i])) {
        dif = goal - nums[i]
    }
}

console.log(`Closest Number Is ${goal-dif}`);

//.2
let nums2 = []
for (let i = 0; i < nums.length; i++) {
    nums2[i] = goal - nums[i];
}

console.log(`Closest Number Is ${nums[nums2.indexOf(Math.min(...nums2))]}`);

// Closest Number Is 88
