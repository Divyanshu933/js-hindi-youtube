//  Primitive
// Primitives are call by value which means when u copy them from one location to another, their duplicate/copied values are pasted..instead of pasting their original reference
//And if u make changes in copy, they occur in copy only...instead of reflecting in original values
//  7 types : String, Number, Boolearn, null, undefined, Symbol, BigInt

const score = 100
const scoreValue = 100.3

const isLoggedIn = false
const outsideTemp = null
let userEmail;

const id = Symbol('123')
const anotherId = Symbol('123')

//console.log(id === anotherId);

const bigNumber = 3456543576654356754n
//console.log(typeof bigNumber);



// Reference Type (Non primitive)
// Non-Primitives are call by reference which means when u copy them from one location to another, their original references are pasted
//And if u make changes in copy, they occur in copy as well as original values
// Array, Objects, Functions

const heros = ["shaktiman", "naagraj", "doga"];
let myObj = {
    name: "hitesh",
    age: 22,
}

const myFunction = function(){
    console.log("Hello world");
}

//console.log(typeof anotherId);

// https://262.ecma-international.org/5.1/#sec-11.4.3

// ++++++++++++++++++++++++++++++++++++++++++++++++++
//Stack and Heap Memory
// Stack (Primitive), Heap (Non-Primitive)
//Primtives are stored in Stack Memory and in that case, u get the copy of the variable declared
//Non-Primtives are stored in Heap Memory and in that case, u get the refernce of the original value


//Here myYtName,anothername are primitives
let myYtName= "divyanshudotcom"
let anothername= myYtName
anothername= "chaiaurcode"

console.log(myYtName);
console.log(anothername);

//Here userOne,userTwo are non-primitives
let userOne={
    email: "user@google.com",
    upi: "user@ybl"
}
let userTwo= userOne

userTwo.email= "divyanshu@google.com"

console.log(userOne.email);
console.log(userTwo.email);