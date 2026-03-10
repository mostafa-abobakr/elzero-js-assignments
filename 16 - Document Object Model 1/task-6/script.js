// Task 6
let results = document.getElementsByClassName("results")[0];
let create=document.querySelector("input[type=submit]")
create.onclick = (e) => {
    e.preventDefault();

    let num = document.querySelector("input[type=number]").value;
    let text = document.querySelector("input[type=text]").value;
    let type = document.querySelector("select").value;

    results.innerHTML = "";

    for (i = 0; i < num; i++) {
        results.innerHTML += `<${type.toLowerCase()} class="box" title="Element" id="id-${i + 1}">${text}</${type.toLowerCase()}>`;
    }
}
