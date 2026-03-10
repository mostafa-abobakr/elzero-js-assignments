// Task 3
let div = document.querySelector("div.our-element")
    let p = document.querySelector("p")
    p.remove();
    let firstDiv = document.createElement("div")
    firstDiv.className = "start";
    firstDiv.setAttribute("title", "Start Element");
    firstDiv.setAttribute("data-value", "Start");
    firstDiv.innerText = "Start";
    let lastDiv = document.createElement("div")
    lastDiv.className = "end";
    lastDiv.setAttribute("title", "End Element");
    lastDiv.setAttribute("data-value", "End");
    lastDiv.innerText = "End";
    div.after(lastDiv)
    div.before(firstDiv)
