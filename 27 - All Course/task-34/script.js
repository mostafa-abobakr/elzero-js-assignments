// Task 34
let arr = [1, 1, 1, 2, 3, 4, 3];

// let uniqueElements=[...new Set(arr)]
let uniqueElements=arr.filter((el,i)=>{return arr.lastIndexOf(el)===i})
console.log(uniqueElements); // [1, 2, 3, 4]
