// Task 1
links = document.links;
    for (let i = 0; i < links.length; i++) {
        if (
            links[i].classList.contains("open") &&
            links[i].innerText === "Elzero"
        ) {
            links[i].click();
        }
    }
