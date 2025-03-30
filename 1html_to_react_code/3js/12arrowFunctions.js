/**
 * Arrow function
 * 
 * - It gives us concise code
 * - it uses => (fat arrow) to make an arrow function
 * syntax
 * 
 * keyword fn_nm = (arglist)=>expression
 */

// var af=(a,b)=>a+b;//if you do the curly brackets it will not return anything implicitly
// console.log(af(10,40));

// var sq=(a)=>a*a 
// console.log(sq(10));

/**
 *  Default argument
 *      If an argument is not provided when calling the function, the default value will be used.
 */
// function myfunc(msg){
//     console.log(msg);
// }
// myfunc()
// myfunc("hello Everyone")
// myfunc(undefined)

function myfunc(msg="good morning"){
    console.log(msg);
}
// myfunc() 
// myfunc("hello Everyone")
// myfunc(undefined)//good morning
// myfunc(null)//null
// myfunc(NaN)//NaN



  // var msg
  // console.log(msg)
  // var msg=undefined
  // console.log(msg)


// function myfunc1(x=100,y=20,z=100){
//     console.log(x+y+z);
// }
// myfunc1()
// myfunc1(200,90)
// myfunc1(200,200)
// myfunc1(200)
// function myfunc1(x=20,y,z=300){
//   console.log('x values is ',x);
//   console.log('y value is ',y);
//   console.log('z value is ',z);
//   
// }
// myfunc1(6)//output: x is 6 y is undefined and z is 300 //hence defaults values should be given from right to left
//output
/**
 * diff b/w actual param and formal parameter
 * when the function is defiend the parameters are called formal parameters
 * when the function is called the actual value passed is called actual parameter
 * 
 * default values are to be given from right to left 
 * for the right output
 */



