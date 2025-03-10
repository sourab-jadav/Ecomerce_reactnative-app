/**
 * Ex - 2
 
Create a function named calc pass two parameters in it which stores numeric values perform addition, subtraction and average of the values which you have
 passed and return all this values and store it in variables using destructing
  with functions and print the values outside the function using backstick
 */

  function calc(a,b){
        let add=a+b;
        let subtraction=a-b;
        let average=(a+b)/2
        return [add,subtraction,average]
  }


  
let [add,sub,avg]=calc(2,3)
  console.log(`the values \n
    Add :${add}\n
    Sub :${sub}\n
    Avg :${avg}
    `);
  


/**
 * Ex- 3
 
Create a function using arrow function concept which takes rest parameter as an argument and find the sum of all the values which
 are passed in the argument if no values are passed when the function is called using actual argument then the sum should be zero

 * 
 */

//  function findSum(...params){
//     let total=0;
//     for (const element of params) {
//         total+=element
//     }
//     return total;
//  }
//  let result=findSum(1,2,3,4)
//  let result2=findSum();
//  console.log(result2);
//  console.log(result);
 

/**
 * Ex - 4
 
Create an arrow function which prints "Good Afternoon Everyone"
 using an IIFE.
 * 
 */

(()=>{
    console.log("Good Afternoon Everyone");
})();


/**
 * fact of a number using nested anonymous function
 */
let num=4;
let factorial=(num)=>{
    let calcfact=(num)=>{
        if (num==1) {
            return num;
        }
        return num*calcfact(num-1)
    }
    return calcfact(num)
}
console.log(factorial(num));