/**
 * Closure :
 * A closure allows a function remember the variables from its scope even after the outer function that created it has completed 
 * its execution.
 * 
 * closures are created every time a function is defined inside another function and has access to the variables of the outer function
 */

// var nm='Sachin'
// function func(){
//     var snm="Tendulkar"
//     console.log(`${nm} ${snm}`)
// }
// func()


// function func1(){
//     var nm="Rahul"
//     function myif(){
//         var snm="dravid"
//         console.log(nm+" "+snm)
//     }
//     myif()
// }
// func1()

// function func2()
// {
//     var nm="jasrpit"
//     function myif(){
//         console.log(nm)
//     }
//     return myif
// }
// var a=fun2()
// a()  //prints jasrpit


// function func4(snm){
//     return function(nm){//tendulkar
//         return snm+" "+nm
//     }
// }
// var x=func4("sachin")
// var y=func4("tendulkar")
// console.log(x("Tendulkar"))
// console.log(y("sachin"))


function of(b){
    function inf(c){
        return b*c;
    }
    return inf;
}
var cl=of(60);
console.log(cl(40))

