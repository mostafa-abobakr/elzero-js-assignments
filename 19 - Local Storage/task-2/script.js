// Task 2
let inputs = document.querySelectorAll("input");
let select = document.querySelector("select");

inputs.forEach(input => {
    input.addEventListener("blur", e => {
        sessionStorage.setItem(input.type, e.target.value);
})
    if (sessionStorage.getItem(input.type)) {
        input.value = sessionStorage.getItem(input.type);
    }
});

select.addEventListener("change", e => {
    sessionStorage.setItem("track", e.target.value)
});

if (sessionStorage.getItem("track")) {
    select.value=sessionStorage.getItem("track")
}
