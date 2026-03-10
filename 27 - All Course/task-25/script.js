// Task 25
let myArr = [10, 10, 20, 20, 10, 30, 50, 20, 10];

// Output Needed
// [];

//1
// myArr = [];
// console.log(myArr);

//2
// myArr.length = 0;
// console.log(myArr);

//3
// for (let i = myArr.length; i >0; i--){
//     myArr.pop()
// }
// console.log(myArr);

//4
// while (myArr.length > 0) {
//     myArr.pop()
// }
// console.log(myArr);

//5
myArr.splice(0);
console.log(myArr);
