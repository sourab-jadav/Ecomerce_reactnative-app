/**
 * in js, the keyword this refers to the context in which a function is executed, it value depends on how the function is called,not where it is defined.
 * in regular function, the value of this is dynamically  determined at runtime on the object that invokes the fucntion 
 * this refers to the object that called the function, when the function is detached from the object, this loses its reference to the object
 * 
 * 
 * 
 * however, arrow functions will behave differently, In AF, this is lexically bound to the context in wihch the arrow function is defined.Arrow function does not have their 
 * lexically bound means you cannot access it outside the scope
 */


// function myfunc(msg){
//     msg=msg
// }
// //js provides the facility to make a function a constructor function
// function myfunc(msg){
//     msg=msg
// }
// var ob=new myfunc()
// var ob1=new myfunc()
// console.log(msg)//error


// function myfunc(msg){
//     msg=msg
// }
// //js provides the facility to make a function a constructor function
function myfunc(msg){
    msg=msg
    x=75;
}
var ob=new myfunc("javascript")
var ob1=new myfunc("kotlin")
myfunc("this")
console.log(x);

console.log(ob);

// console.log(msg)//error


// function myfunc(msg){
//     this.msg=msg //it is not referred with the context of the function
// }
//js provides the facility to make a function a constructor function
// function myfunc(msg){
//     this.msg=msg
// }
// var ob=new myfunc("js")
// var ob1=new myfunc("kotlin")
// console.log(ob1.msg)//undefined



// var obj1={
//     Jno:10,
//     nm:'Sachin Tendulkar',
//     pd:function(){
//         return `Jno is ${Jno}\n Name is ${nm}`
//     }
// }


// console.log(obj1.pd)//it tells pd is function
// console.log(obj1.pd())//gives error jno is not defined



// var obj1={
//     Jno:10,
//     nm:'Sachin Tendulkar',
//     pd:function(){
//         return `Jno is ${this.Jno}\n Name is ${obj1.nm}`//the value of this is dynamically attached to the function when the obj is created
//     }
// }
// console.log(obj1.Jno)
// console.log(obj1.nm)
// console.log(obj1.pd())//gives error jno is not defined





// var obj1={
//     Jno:10,
//     nm:'Sachin Tendulkar',
//     pd:()=>{
//         return `Jno is ${this.Jno}\n Name is ${obj1.nm}`//here when using arrow function this is present in the global context
//     }
// }
// console.log(obj1.Jno)
// console.log(obj1.nm)
// console.log(obj1.pd())//it will not be in the object context,but it will be in global context