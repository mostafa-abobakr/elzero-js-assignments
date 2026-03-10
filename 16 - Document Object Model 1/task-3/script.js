// Task 3
let dollars = document.querySelector("form input[type=number]");
console.log(dollars)
let result = document.getElementsByClassName("result")[0];
console.log(result)

dollars.oninput = () => {
    if (dollars.value === ""|dollars.value === "0") {result.innerHTML ="{0} USD Dollar = {0} Egyptian Pound" }
    else {
        result.innerHTML = `{${dollars.value}} USD Dollar = {${(dollars.value * (15.6)).toFixed(2)}} Egyptian Pound`;
    }
}
