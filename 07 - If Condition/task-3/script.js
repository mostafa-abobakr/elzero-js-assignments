// Task 3
let Num1 = 10;
let num2 = 30;
let num3 = "30";

if (num3>Num1&&typeof(num3)!==typeof(num2))
{
console.log(`${num3} Is Larger Than ${Num1} And Type string Not The Same Type As number`);
}

if (num3 > Num1 && num3 == num2 && typeof(num3) !== typeof(num2)) {
  console.log(`${num3} Is Larger Than ${Num1} And Type string Not The Same Type As number`);
}

if (num3 != Num1 && typeof(num3) !== typeof(num1) && typeof(num3) !== typeof(num2)) {
  console.log(
    `${num3} value And Type Is Not The Same As ${Num1} And Type Is Not The Same As ${num2}`
  );
}
