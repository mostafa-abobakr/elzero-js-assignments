// Task 24
function dashBetweenOdd(num) {
  let Num = num.toString();
  let result = "";

  for (let i = 0; i < Num.length; i++) {
    result += Num[i];
    if (
      i < Num.length - 1 &&
      Num[i] % 2 !== 0 &&
      Num[i + 1] % 2 !== 0
    ) {
      result += "-";
    }
  }

  return result;
}

console.log(dashBetweenOdd(150653127));   // 1-5065-3-127
console.log(dashBetweenOdd(5314557922));  // 5-3-145-5-7-922
