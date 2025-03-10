//tsc --help
console.log('this is the first line');
var a = 10;
console.log(typeof a);
var islogin = true;
var num = 10;
console.log(typeof num); //number
// num="hello"//error
var x;
console.log(typeof x); //undefined
// let nums:number[]=[10,20,30,40,"450"] //this is not acceptable
// let alpha:string[]=["a","b","hello",10<error>,false<error>]
var alphanum;
alphanum = 10;
alphanum = "hello";
// alphanum=true //this shows error
var alphanums = [10, 20, 30, 40, "10", "20"];
var new_nums = [10, 20, 30, 40]; //type=number[]
console.log(typeof new_nums);
var new_alphanums = [10, 20, 30, "this", "that"]; //though we have not specified here implicitly it is of type (string|number)[]
// new_alphanums=[10,40,false]//this throws error it only accepts string or number
var rgb;
rgb = [100, 300, 23];
var user; //this means that you can inititalize the user with only 1string followed by one number followed by one more string
user = ["sachin", 50, "mumbai"];
// user=["sachin","mumbai",50]//error
user.push('tendulkar');
console.log(user);
console.log("==================");
// function joinName(firstname?:string,lastname:string){ //this raises an error saying required parameter cannot follow an optional parameter
//     return firstname+lastname;
// }
var GenericNumber = /** @class */ (function () {
    function GenericNumber() {
    }
    return GenericNumber;
}());
var genericNumber = new GenericNumber();
var result = genericNumber.add(10, 10);
console.log(result);
console.log(typeof result);
//any
var sample;
sample = 10;
sample = "hello";
sample = true;
sample = [10, 20, true];
//enum
// enum Color{Red,Blue,Green}
// //it is better to declare enum with uppercase
// let c:Color 
// c=Color.Red
// console.log(c);//0
// c=Color.Blue 
// console.log(c);//1
var Days;
(function (Days) {
    Days[Days["Sun"] = 1] = "Sun";
    Days[Days["Mon"] = 2] = "Mon";
    Days[Days["Tue"] = 3] = "Tue";
    Days[Days["Wed"] = 4] = "Wed";
    Days[Days["Thu"] = 5] = "Thu";
    Days[Days["Fri"] = 6] = "Fri";
    Days[Days["Sat"] = 7] = "Sat";
})(Days || (Days = {}));
var d;
d = Days.Mon;
console.log(d);
//enum is used to provide a constant to a named_value
var City;
(function (City) {
    City[City["mumbai"] = 100] = "mumbai";
    City[City["chennai"] = 150] = "chennai";
    City[City["Delhi"] = 50] = "Delhi";
})(City || (City = {}));
var _c;
_c = City.chennai;
console.log(_c);
//literals 
var webtech;
webtech = "html";
webtech = "css";
var an1;
var an2;
var an3;
var s1;
var sw;
