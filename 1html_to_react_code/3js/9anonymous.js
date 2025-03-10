/**
 * anonymous function
 * 
 * - a function without any name is known as anonymous function
 * - it is also referred as function expression
 * - as functions are treated as first class citizens in js, it will
 */


(function(){
    console.log("good evening everyone");
    
})();


var an=function(){
    console.log("good evening everyone");
}
an()

var an1=function(msg){
    console.log(msg);
}
an1("everyone kindly focus on the work in hand, your weekend will start in half n hour")

var an2=function(){
    return 'only half n hour to go so please focus'
}

console.log(an2());

var add=function(a,b){
    return a*b;
}
