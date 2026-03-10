// Task 5
Div = document.createElement("div");
Div.innerHTML = "10";
document.body.appendChild(Div);
function countDown() {
    Div.innerHTML -= 1;
    if (Div.innerHTML === "5") {
        window.open("https://elzero.org", "_blank", "width=400,height=500,top=20,left=950");
    }
    if (Div.innerHTML === "0") {
        clearInterval(counter);
    }
}
let counter = setInterval(countDown, 1000);
