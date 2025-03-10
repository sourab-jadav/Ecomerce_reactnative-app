var _this = this;
var user1;
user1 = { name: "sachin",
    age: 50,
    location: "mumbai",
};
// let p1:Product={ //this way you no need to create the defination again and again
//     name:"mobile",
//     brand:"apple",
//     price:50000,
//     instock:true,
//     getTitle:function(){//function expression
//         console.log(this);//it will display the entire object means it remember the lexical context (means it rmembers the location where it got created)
//         return this.name+"|"+this.brand
//     }
// }
var p2 = {
    name: "laptop",
    brand: "dell",
    price: 1,
    instock: false,
    getTitle: function () {
        console.log(_this); //this will display {}(empty)
        return _this.name + "|" + _this.brand; //here we get undefined | undefined
    }
};
//this is the only case
//arrow function does not remember the location where it is created
// console.log(p2.getTitle());
// now why we should go for a class because it does not contain defination for the function
// so you have to repeat the logic every time you create an object 
var Human = /** @class */ (function () {
    function Human(f_name, l_name, _age, _loc) {
        this.fname = f_name;
        this.lname = l_name;
        this.age = _age;
        this.location = _loc;
    }
    Human.prototype.fullname = function () {
        return this.fname + "-" + this.lname;
    };
    return Human;
}());
var h1 = new Human("sachin", "tendulkar", 50, "mumbai");
console.log(h1);
console.log(h1.fullname());
