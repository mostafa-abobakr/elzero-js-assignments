// Task 3
function ageInTime(theAge) {
    if (theAge > 100 || theAge < 10) {
        console.log("Age Out Of Range");
        return;
    }

    let months = theAge * 12;
    let days = theAge * 365;
    let weeks = Math.round(days / 7);
    let hours = days * 24;
    let minutes = hours * 60;
    let seconds = minutes * 60;
    console.log(`your age is ${theAge} years`)
    console.log(`your age is ${months} months`)
    console.log(`your age is ${weeks} weeks`)
    console.log(`your age is ${days} days`)
    console.log(`your age is ${hours} hours`)
    console.log(`your age is ${minutes} minutes`)
    console.log(`your age is ${seconds} seconds`)
}

// Needed Output
ageInTime(110); // Age Out Of Range
ageInTime(38); // Months Example => 456 Months
