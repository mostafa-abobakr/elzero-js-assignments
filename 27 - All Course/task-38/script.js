// Task 38
let str = "i lovE elzeRO weB schOOL";
let arr = str.split(" ")
for (let i = 0; i < arr.length;i++) {
    arr[i]=arr[i][0].toUpperCase()+arr[i].slice(1).toLowerCase()
}

console.log(arr.join(" "))
// Output Needed
// ("I Love Elzero Web School");
