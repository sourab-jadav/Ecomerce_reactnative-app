/**
 * reusability
 * 
 * the class which is inheriting the property is known as derived/sub/child
 * the class whose property is inherited is known as base/super/parent
 * 
 * the keyword extends is used to inherit the property of one classa to another class 
 */

class Vehicle{
    constructor(){
        console.log("Constructor of vehicle class")
    }
    display(){
        console.log("constructor of vehicle class")
    }
}

class Car extends Vehicle{
    constructor(){
        super();//if you don't call this it will result in error
        console.log("constructor of car class");
    }
    display(){
        console.log("method of car class..");
    }
}

var c= new Car();
c.display()//it will always call display of 
c.display1();
console.log(c instanceof Car)
console.log(c instanceof Vehicle);