// Loop Challenge
let myAdmins = ["Ahmed", "Osama", "Sayed", "Stop", "Samera"];
let myEmployees = ["Amgad", "Samah", "Ameer", "Omar", "Othman", "Amany", "Samia", "Anwar"];
let counter = 0;
let index = 1;
for (let i = 0; i < myAdmins.length; i++){
    if (myAdmins[i] === "Stop") break;
    else counter++;
}
document.write(`<div>We Have ${counter} Admins</div>`);
document.write(`<hr/>`);
for (let i = 0; i <counter; i++) {
    document.write(`<div>The Admin For Team ${i + 1} Is ${myAdmins[i]}</div>`);
    document.write(`<h3>Team Members:</h3>`);
    for (let j = 0; j < myEmployees.length; j++) {
        
        if (myEmployees[j][0] === myAdmins[i][0]) {
            document.write(`<p>- ${index} ${myEmployees[j]}</p>`);
            index++;
        }
        else continue;
    }
    index = 1;
    document.write(`<hr/>`);
}
