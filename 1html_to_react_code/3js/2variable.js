/*
var - it allows us to redeclare and reassign a value to a variable

let - it allows us to reassign a vlaue to a variable but it does not allow us to redeclare a variable

const - it neither allows us to redeclare a variable nor reassign a value to a variable

let

const
*/

var s1="Hello Everyone"
console.log(s1);


var s1="good morning";
console.log(s1);
//compiles till here 
//it tells us that var variable allows us to assign and redeclare


let s2="india lost the test series to NZ 3-0 NZ is the first team to whitewash indian team in their home soil when a test series is having 3 or more matches"
console.log(s2);
// let s2= "india is the only to beat australia at both the stadiums in perth"
// console.log(s2);//you will get an error saying idetifier s2 has already been declared

// but you can reassign the value here
s2="idndia is the only to beat austrailia at botht he stadiums in perth"
console.log(s2);

//in the case of const you cannot redeclare or reassign the variable 
const s4=10
console.log(s4);

//let and const are introduced to js from ES6 i.e icmascript 2015


