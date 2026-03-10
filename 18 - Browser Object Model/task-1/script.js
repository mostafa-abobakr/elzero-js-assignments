// Task 1
let num = window.prompt("Print Number From – To", "5-20").split("-");
for (let i = Math.min(...num); i <= Math.max(...num); i++) {
    document.write(i + "<br>");
}
