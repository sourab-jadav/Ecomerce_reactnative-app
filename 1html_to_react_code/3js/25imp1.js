//named export allows us to import multiple items 
//hence it is case sensity
//in terms of default export it not necesary that when importing the name should be same it will get the default exported field
//default export does not require brackets

// import { add } from './24modules.js';
// var result = add(10,40)
// console.log(result)

// import addition from './24modules.js'
// var result=addition(2,4);
// console.log(result);

export var add=(a,b)=>a+b;
export var mul=(a,b)=>a*b;

