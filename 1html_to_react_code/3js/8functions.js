/**
 * functions
 * - it is a block of code
 * - it is used to perform a specific task
 * - it is reusable
 * - it will reduce the complexity of the code.
 * - it makes the debugging easier.
 * 
 * syntax:
 * function fnm(argulist(optional)){
    //block of code
    //return(optional)
 * }
    fnm(argulist(optional))
 * 
 */
//function scope here
    // function f1(){
    //     console.log("A very good afternoon to everyone...")
    // }

    // f1();

    // var g1="global value"
    // function scp(){
    //     console.log(g1);
        
    // }
    // scp();//global value
    // console.log(g1);//global value
    
    // var g1="global value"
    // function scp(){
    //     var l1="my value"
    //     console.log(g1);
    //     console.log(l1);
    // }
    // scp();//my value ,global value,my value
    // console.log(g1);//global value
    // console.log(l1);//error(reference) here l1 cannot be found


    // //if you want to use this variable l1 outside the scope 
    // //if you don't use any keyword with l1 it will make the variable global 
    
    // var g1="global value"
    // function scp(){
    //     l1="my value"
    //     console.log(g1);
    //     console.log(l1);
    // }
    // // scp();//my value ,global value,my value
    // console.log(g1);//global value
    // console.log(l1);//my value


// var z=100
// function f5()
// {
//     var x=50
//     if (true) {
//         let y=60
//         console.log(x);
//         console.log(y);
//     }
//     console.log(x);
//     console.log(y);//here let and const are block scope hence it will through error
// }
// f5()

// console.log(x);//error
// console.log(y);//error
// console.log(z);//100


// var y=40;
// function myof(){
//     var y=60
//     function myif()
//     {
//         var y=80;
//         console.log(y);
//     }
// }
// myif()//you cannot access it outside it's scope hence there will be error here
// myof()


// let petname="rocky"
// function myfunc(){
//     fruit="apple"
//     console.log(typeof petname +' - '+'mypetname is '+petname)
// }
// myfunc()
// console.log(typeof petname +'- '+'mypetname is '+petname+' fruit name is '+fruit)


let petname="rocky"
function myfunc(){
    fruit="apple"
    console.log(typeof petname + ' - '+ 'My petname is '+petname);
}
console.log(fruit);

// console.log(typeof petname + ' - '+ 'My petname is '+petname+ 'Fruit name is '+fruit);


