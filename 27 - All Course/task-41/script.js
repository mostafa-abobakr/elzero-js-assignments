// Task 41
const myData = {
  user: "Elzero",
  age: 41,
  country: "Egypt",
};

// 1
// let cloned = Object.assign({}, myData);

// 2
// let cloned = { ...myData };

// 3
// let cloned = JSON.parse(JSON.stringify(myData));

// 4
let cloned = {};
// for (let key in myData) copy4[key] = myData[key];

console.log(cloned); // {user: 'Elzero', age: 41, country: 'Egypt'}
