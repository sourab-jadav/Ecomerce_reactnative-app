// Create an object named student with the following properties:
// name:  string 
// courses: An array of strings
// Add a method addCourse that takes a course name as an argument and adds it to the courses array.

// const student={
//     name:String,
//     courses:[],
//     addCourse:function(course){
//         this.courses.push(course)
//     }
// }
// student.name="sourab"
// student.addCourse("dsa")
// console.log(student.name,student.courses);


// Create the below array of objects and calculate the total bill amount
	// let cart = [    
	// { name: "Laptop", price: 1000, quantity: 5 },    
	// { name: "Smartphone", price: 600, quantity: 10 },    
	// { name: "Tablet", price: 300, quantity: 15 }
	// ]

    // let total=0;
    // for (const element of cart) {
    // total += element.price
    // }
    // console.log(total);
    

// Ex- 8 
// Define a class named Book with the following properties and methods:
// Properties: title, author, year
// Methods: getInfo() - Returns a string with the book's information in the format "Title by Author (Year)".
// Create an instance and print the book info

// class Book{
//     constructor(title,author,year){
//         this.title=title
//         this.author=author 
//         this.year=year
//     }
//     getInfo(){
//         return `${this.title} by ${this.author} (${this.year})`
//     }
// }
// var c= new Book("Good Book","raju","1999")
// console.log(c.getInfo());


// Ex-9
// Create the following Class hierarchy using JavaScript
// Parent : Vehicle [ properties : speed, color  ; operations : setSpeed(), drive() ] 
// Child : Car [ properties : milege ; operations : setSpeed(), drive() ]
// Using the Object of the derived class access all the properties of the base and derived class.


// class Vehicle{
//     constructor(speed,color){
//         this.speed=speed;
//         this.color=color;
//     }
//     setSpeed(speed){
//         this.speed=speed;
//     }
//     drive(){
//         console.log("In the driving state");
//     }
// }

// class Car extends Vehicle{
//     constructor(speed,color,milage){
//         super(speed,color);
//         this.milage=milage;
//     }
// }

// var c=new Car(45,"blue",70);
// c.drive();



// Ex - 10
// Create a module cart.js with a Cart class having an array of strings and methods to add to and remove from cart, Export the Cart class and import in another module to create an instance and test the methods
// 1. Imagine you're building a small part of a shopping cart where you calculate the total price, check for discounts, and determine if the user qualifies for free shipping.
// Add the price of 2 items and apply a discount of 10%
// Check variable qualifiesForFreeShipping if user qualifies for a free shopping using ternary operator. If eligible, no shipping cost involved, else add ₹10 to the total
// Display the final bill amount


// EX-11
// 1. Imagine you're building a small part of a shopping cart where you calculate the total price, check for discounts, and determine if the user qualifies for free shipping.
// Add the price of 2 items and apply a discount of 10%
// Check variable qualifiesForFreeShipping if user qualifies for a free shopping using ternary operator. If eligible, no shipping cost involved, else add ₹10 to the total
// Display the final bill amount

// calculating the total price
