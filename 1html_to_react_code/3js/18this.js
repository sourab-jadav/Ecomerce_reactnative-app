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


//js provides the facility to make a function a constructor function
// function myfunc(msg){
//     msg=msg
// }
// var ob=new myfunc(49)
// var ob1=new myfunc(123)
// console.log(msg)//error
// console.log(ob.msg);//undefined





//js provides the facility to make a function a constructor function
// function myfunc(msg){
//     this.msg=msg
// }
// var ob=new myfunc("js")
// var ob1=new myfunc("kotlin")
// console.log(ob1.msg)//kotlin
// console.log(ob.msg)//js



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
// console.log(obj1.pd())//this will work fine





var obj1={
    Jno:10,
    nm:'Sachin Tendulkar',
    pd:()=>{
        return `Jno is ${this.Jno}\n Name is ${obj1.nm}`//here when using arrow function this is present in the global context
    }
}
// console.log(obj1.Jno)
// console.log(obj1.nm)
// console.log(obj1.pd())//it will not be in the object context,but it will be in global context
// 

/**
 * NOTE:
 * this in arrow function present in obj does not works as expected
    * 
    when using objects always use normal functions
 */