let num=33
//console.log(typeof num);

let score1="33"
//console.log(typeof score1);
//console.log(typeof(score1));

let valueInNumber=Number(score1)
//console.log(typeof valueInNumber);
//console.log(valueInNumber);

let score2="33abc"
console.log(typeof score2);

let valInNum=Number(score2)
//console.log(typeof valInNum);
//console.log(valInNum); //NotANumber

/*
if score=null -> 0
if score=undefined -> NaN
if score=true/false -> 1/0
if score="hitesh" -> NaN
*/


// "33" => 33
// "33abc" => NaN
//  true => 1; false => 0

let isLoggedIn = "hitesh"

let booleanIsLoggedIn = Boolean(isLoggedIn)
//  console.log(booleanIsLoggedIn);

// 1 => true; 0 => false
// "" => false
// "hitesh" => true

let someNumber = 33

let stringNumber = String(someNumber)
// console.log(stringNumber);
// console.log(typeof stringNumber);