// Task 2
let add=document.querySelector("input.classes-to-add")
    let remove = document.querySelector("input.classes-to-remove")
    let current=document.querySelector("div[title=Current]")
    let list = document.querySelector("div.classes-list > div");

    function showClass() {
        list.innerHTML = "";
        let sorted = current.classList.value.split(" ").sort();
        if (sorted.length === 0) {
            list.innerHTML = "No Classes To Show";
            return;
        }
        for (i = 0; i < sorted.length; i++)
        {
            list.innerHTML += `<span>${sorted[i]}</span>`;
        }
    }

    add.addEventListener("blur", function () {
        let classes = add.value.toLowerCase().trim().split(" ");
        for (let i = 0; i < classes.length; i++){
            if(add.value!=="") {current.classList.add(classes[i])}
        }
        showClass()
        console.log(current.classList)
        add.value=""
    })

    remove.addEventListener("blur", function () {
        let classes = remove.value.toLowerCase().trim().split(" ");
        for (let i = 0; i < classes.length; i++){
            if(remove.value!=="") {current.classList.remove(classes[i])}
        }
        showClass()
        console.log(current.classList)
        remove.value=""
    })
