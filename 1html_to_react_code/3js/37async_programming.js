/**
 * async / await provdes us a syntax which behaves and looks like synchronous code, hence making it more readable and elegant at the same time makes it easier to write and debug as well.
 * 
 * with promise, we can handle errors using .catch(), while async/await allows us to use standard 
 * try..catch to deal with it.
 * 
 * async :it will define the function as asynchronous.
 * 
 * - it will always return a promise, so if we return a value it will be automatically wrapped in a 
 * resolved promise.
 * 
 * await : it is used inside async function.
 * 
 * - it will pause the execution until a promise resolves or rejects.
 * - it will make the function wait for the result of the promise before continuing
 */


// console.log("My Alltime Indian ODI Cricket Team")
// let mp = (ms) => new Promise((resolve)=>setTimeout(() => resolve, ms))
// let ft=async()=>{
//     await mp(2000);
//     console.log("sachin");
//     await mp(2000);
//     console.log("rohit");
//     await mp(2000);
//     console.log("virat");
//     await mp(2000);
//     console.log("kapil");
//     await mp(2000);
//     console.log("zaheer");
//     await mp(2000);
//     console.log("bumrah");
// }
// console.log("You can have your own choice of top 11 : Mine are getting Loaded  here")

console.log("My Alltime Indian ODI Cricket Team")
let mp = (ms) => new Promise((resolve)=>setTimeout(() => resolve, ms))
let ft=async()=>{
    await mp(2000);
    console.log("sachin");
    await mp(2000);
    console.log("rohit");
    await mp(2000);
    console.log("virat");
    await mp(2000);
    console.log("kapil");
    await mp(2000);
    console.log("zaheer");
    await mp(2000);
    console.log("bumrah");
}
ft()
console.log("You can have your own choice of top 11 : Mine are getting Loaded  her")