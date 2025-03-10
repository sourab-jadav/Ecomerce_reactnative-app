//you can use the interface to create multiple objects with similar defination
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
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
    Object.defineProperty(Human.prototype, "age", {
        get: function () {
            return this.h_age;
        },
        /**
         * accessing the attributes with getters and setters
         */
        set: function (newage) {
            if (newage > 0 || newage < 100) {
                this.h_age = newage;
            }
        },
        enumerable: false,
        configurable: true
    });
    return Human;
}());
var h1 = new Human("sachin", "tendulkar", 50, "mumbai");
console.log(h1);
// console.log(h1.fname);//error
// h1.age=80 //h1.age(80)
// h1.age=100//you can access the attributes outside the class as well
console.log(h1.age); //in the background it will call h1.age()
console.log("printing the age : ".concat(h1.age));
console.log("the h1 age value is ", h1.h_age);
console.log(h1.fullname());
var Employee = /** @class */ (function (_super) {
    __extends(Employee, _super);
    function Employee(f_name, l_name, _age, _loc, id, sal, exp) {
        //if you are using inheritence means super is mandatory 
        //and super must be the first statemetn in the constructor
        var _this = _super.call(this, f_name, l_name, _age, _loc) || this;
        _this.empdetails = function () {
            return "I am ".concat(_this.fullname(), "  from ").concat(_this.location, " having ").concat(_this.exp, " year of exp with salary of ").concat(_this.salary);
        };
        _this.eid = id;
        _this.salary = sal;
        _this.exp = exp;
        return _this;
    }
    return Employee;
}(Human));
var e1 = new Employee("virat", "kholi", 34, "mumbai", 12, 5000, 5);
console.log(e1.empdetails());
// template string in js
