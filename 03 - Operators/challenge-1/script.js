// Challenge 1
let a = 10;
let b = "20";
let c = 80;
console.log(++a + +b++ + +c++ - +a++);//=>11+20+80-11=100 a=12 b=21 c=81
console.log(++a + -b + +c++ - -a++ + +a); //=> 13+-21+81+13+14=100 a=14 b=21 c=82
console.log(--c + +b + --a * +b++ - +b * a + --a - +true);//=>81+21-13+12-1=100
