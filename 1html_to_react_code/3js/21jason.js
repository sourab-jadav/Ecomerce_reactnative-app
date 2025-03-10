/**
 * json - javascript object notation
 * - it is data exchange format between a server and a web applicaton
 * - it is a language independent format
 * - widely used format for representing structured data
 * - json data can be created using key-value pairs
 * - keys must be strings enclosed in double quotes
 * - function is a keyword that is banned inside the class
 * 
 * Syntax :
 * {
 *      "key1" :"value1",
 *      "key2" :"value2"
 * }
 * to convert a json string into a js object we use a method json.parse()
 * 
 * to convert a js object to a json string we use a method known as json.stringfy()
 */

// let job={
//     nm : 'sachin',
//     jno : 10,
//     reords:{
//         cnt:100,
//         fif:150
//     }
// }
// console.log(job)
// //let's convert a js object into a json string
// let jstr1 = JSON.stringify(job)
// console.log(typeof jstr1);
// //let's convert a json string to a javascript object
// let jsnst='{"nm":"sachin","jno":10';
// let jsnob=JSON.parse(jsnst);
// console.log(jsnob)
// console.log(jsnob.nm)
// console.log(j.jno)
// console.log(jsnst)




/**
 * 1.class
 * 2.object
 * 3.inheritence
 * 4.encapsulation
 * 5.abstraction
 * 6.polymorphism
 */

// let's say i got something called as car
// i got this few names of car 
// car is a class and names are object

// we often talk that car is a blue print
// say i got a picture of a car 
// will i be able to drive it - no


//encapuslation
//abstraction - how it is done behind the scenes is not known but we can see the functionality
//

//polymorphism
//speaking the hello how are you in difference languages
//
class Vehicle
{
    constructor(){
        console.log("It will get called when the object of the class is created..")
    }
    display(){
        console.log("it's a method of vehicle class..")
    }
}
// var v= new Vehicle()
// var v1=new Vehicle()
// v.display()
// console.log(typeof v)
// console.log(typeof Vehicle)//here the op is function

// class Myclass{
//     constructor(){
//         console.log("class created")
//     }
//     display(){
//         console.log("good afternooon")
//     }
// }
// new Myclass().display();


//as the type of class is a funtion can i store it in a variable

//how to create a class reference ?
var myobj=class {
    constructor(){
        console.log("class created")
    }
    display(){
        console.log("good afternooon")
    }
}
new myobj().display();
