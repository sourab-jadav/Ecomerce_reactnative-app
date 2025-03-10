/**
 * in js, a callback is a function passed as an argument to another function and executed after some operation is completed.
 * 
 * callbacks are used in asynchronous programming in js.
 * 
 * a callback function is called after the execution of the parent function is completed
 * it will allow JS to handle tasks asynchronously without blocking the main thread
 * 
 * why to use callback
 * 
 * - it makes the executed to work in correct order.
 * - it make the program non-blocking
 * 
 * 
 * we can return a function
 * pass as argument
 */

let sayHello=function(name){
    console.log(`Hello,${name}...`)
}
function processCB(name,callback){
    console.log("processing Name:"+name)
    callback(name)
}
processCB('Sachin',sayHello)
setTimeout(function(){
    console.log('the message will get displayed after 4 seconds')
},4000);//here the anonymous function is called as argument to annother function hence it becomes callback function
let myarr=[1,2,3,4]
let vc=myarr.map(function(num){
    return num*2
})
console.log(vc)

//can we use arrow function
setTimeout(() => {
    console.log('the message will get displayed after 4 second');
}, 2000);
let newArr=myarr.filter(num=>num%2)
console.log(newArr);







//what is the diff between method and function
//function written inside class is method