/**
 * Error Handling is crucial for building robust and reliable applications
 * The try...catch statement allows you to handle runtime errors gracefully without crashing the 
 * application.
 * 
 * We can use throw statement, which helps in throwing custom errors when certain unwanted conditions occurs.
 * 
 * Error Object over here have some useful properties 
 * 
 * try - here the code which may lead to an error or throw an error is placed
 * catch - here the code which is used to handle the error is placed.
 * finally - if present is always executed regardless of an error occurs or not
 */

/**
 * message - if I want to get the readable discriptiono of an error i can use 
 * 
 * name    - it helps us to identify the type of the error
 * 
 * stack  - It will help us to debug 
 */

// try{
//     let c = 100/0;
//     console.log(c);
// }catch(){//error object must be placed here //read the error here
//     console.log("Hello")
// }finally{
//     console.log("if present I present will");
//}

try{
    let c = 100/0;
    console.log(c);
    // throw new Error("Infinite is not the required output...")
    throw new TypeError("Infinity is not the required output...")
}catch(error){
    console.log("Message : ",error.message);
    console.log("Hello")
    console.log("Stack : ",error.stack)
}finally{
    console.log("if present I present will");
}