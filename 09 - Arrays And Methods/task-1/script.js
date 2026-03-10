// Task 1
let myFriends = ["Ahmed", "Elham", "Osama", "Gamal"];
let num = 3;

// Method 1
myFriends.pop();
console.log(myFriends); // ["Ahmed", "Elham", "Osama"];

// Method 2
myFriends.splice(num, 1);
console.log(myFriends); // ["Ahmed", "Elham", "Osama"];

// Method 3
myFriends.length = num;
console.log(myFriends);
