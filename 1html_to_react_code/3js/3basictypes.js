/*
basic types
- number
- string
- boolean
- undefined
- null (object)
*/
// in js you can use '' or "" for strings
var s1 = "sachin tendulkar"
var s2 = "sachin tendulkar"
var s4 = "a"
var s5 = 'a'
console.log(s4,typeof s4); //it states that it is string

// typeof operator
var s1=8
var s2=10.89
var s4=1234567890.96
var s5=0b11001
var s6=0o7341
//all these will be converted of type number
console.log(s1, typeof s1);
console.log(s2, typeof s2);
console.log(s4, typeof s4);

var s1= true
var s2=false

console.log(s1,typeof s1);
console.log(s2,typeof s2);

var x;
var x1 = null;
console.log(x,typeof x); //here x will be undefiend and type of it will be undefined
console.log(x1,typeof x1);//here x1 will be null and type of it will be Object


var x4;
var x2 = undefined
var x5 = null
var x6 = ''
console.log(x4,typeof x4); //here it is undefiend,undefiend
console.log(x2,typeof x2); //undefined,undefiend
console.log(x5,typeof x5); //null,object
console.log(x6,typeof x6); //blank string
console.log(typeof y);  //undefined
//if you are not declared a variable and yet you are trying to find the datatype of it 
//the interpreter 
console.log(y); //error