/**
 * IIFE - Immediately Invoked Function Expression
 */

(function(){
    console.log("js session")
})();

(function(sub){
    console.log(`We are learning ${sub}`)
})('javascript');

(function(a,b){
    return a*b;
})(20,50);

var multiply=(function(a,b){
    return a*b;
})(20,50);
console.log(multiply);


console.log((function(a,b){
    return a*b;
})(20,50));

/**
 * what do you mean by first class function in python
 * passed as argument
 * can store a variable
 * 
 */