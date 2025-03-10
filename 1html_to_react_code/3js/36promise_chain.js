
/**
 * let's work with promises 
 * to avoid callback hell
 */


// let mp =(ms) => new Promise((resolve)=> setTimeout(() =>     
// resolve, ms))
// mp(2000).then(()=>{console.log("Sachin")
//     return mp(2000);
// })
// .then(()=>{
//     console.log("rohit");
//     return mp(2000);
// })
// .then(()=>{
//     console.log("virat");
//     return mp(2000);
// })
// .then(()=>{
//     return mp(2000);
// })
// .then(()=>{
//     console.log("Dhoni")
//     return mp(2000);
// }).then(()=>{
//     console.log("we are at the end");
// });



let fetchpromise=fetch("https://jsonplaceholder.typicode.com/posts")
fetchpromise
.then((res)=>res.json())
.then((jsondata)=>console.log(jsondata))
.catch((error)=>console.log(err))
.finally(()=>console.log('completed...'))
console.log('last statement');


//another way of handling the proise is using async and await
/**
 * here 
 * fetch() and res.json() are returning promise means they are performing the asynchronous task
 * 
 * Rule of thumb:
 * any statement that is returning the promise we have to put the await keywork there
 */
// let getdata=async ()=>{
//     try{
//     let res=await fetch("https://jsonplaceholder.typicode.com/posts")
//     let jsondata=await res.json()
//     console.log(jsondata);
//     }catch(err){
//         console.log(err);
//     }finally{
//         console.log('end of the async task');
//     }
// }
// getdata()