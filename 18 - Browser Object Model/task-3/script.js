// Task 3
Div = document.createElement("div");
Div.innerHTML = "10";
document.body.appendChild(Div)
function countDown() {
    Div.innerHTML -= 1;
    if (Div.innerHTML === "0") {
        clearInterval(counter);
    }
}
let counter = setInterval(countDown,1000)
