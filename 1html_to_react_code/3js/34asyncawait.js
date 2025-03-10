/**
 * It is used to handle asynchronous programming in js
 * 
 * Promise has 3 states
 * 
 * 1. Pending - Initial state, enither fulfilled nor rejected 
 * 2. fulfilled - an operation is completed successfully
 * 3. rejected - an operation has failed 
 * 
 * A promise is an object representing the completion or failure of an Asynchronous operation
 * and its resulting value
 * 
 * resolve - .then()
 * reject - .catch()
 * 
 */

// let mp = new Promise((resolve,reject)=>{
//     var cnd=false 
//     if(cnd){
//         resolve("The Promise is resolved....")
//     }else{
//         reject("The promise is rejected....")
//     }
// });//read the error that is formed here


let mp = new Promise((resolve,reject)=>{
    var cnd=false //also try with false
    if(cnd){
        resolve("The Promise is resolved....")
    }else{
        reject("The promise is rejected....")
    }
});
mp
.then(res=>console.log(res))
.catch(err=>console.log(err))


//here the main aspect is readability
//calbacks promises and async await are just the syntactic sugars of each other