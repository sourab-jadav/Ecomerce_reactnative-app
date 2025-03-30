/**
 * RP - rest parameters
 * - it can take zero or more values in an argument based on our requirements
 * - it is denoted by ... followed by an argument name
 * - it is used to accept indefinite number of arguments which will be stored in the form of array
 * - If present the rest parameters must be the last parameters in the function declaration
 * - you cannot have more than one rest parameters
 * 
 * Syntax:
 * function fnm(...arg){
     block of code
 * }
 * 
 */

// function f1(nm,snm,...frnds){
//    return nm,snm,frnds
// }
// console.log(f1('sachin','sharma','rahul','rohit','sourav','sehwag'));


/**
 * whenever you want to print multiple values put it in []
 */
function f1(nm,snm,...frnds){
   return [nm,snm,frnds]
}
console.log(f1('sachin','sharma','rahul','rohit','sourav','sehwag'));
console.log(f1()); //[undefined,undefined,[]]
console.log(f1('sachin'));//['sachin',undefined,[]]
console.log(f1('sachin','tendulkar'));//['sachin','tendulkar',[]]
console.log(f1('sachin','sharma','rahul','rohit','sourav','sehwag','pant','bumrah'));//['sachin','sharma',['rahul','sourav','sehwag','pant','bumrah']]
 

// function f1(nm,...frnds,snm,){//it will give error because snm is unreachable
//    return [nm,snm,arg]
// }


