
//tsc --help
console.log('this is the first line');
let a:number =10
console.log(typeof a)
let islogin:boolean=true 

let num=10
console.log(typeof num);//number
// num="hello"//error
let x
console.log(typeof x);//undefined

// let nums:number[]=[10,20,30,40,"450"] //this is not acceptable
// let alpha:string[]=["a","b","hello",10<error>,false<error>]

let alphanum:number|string
alphanum=10
alphanum="hello"
// alphanum=true //this shows error

let alphanums:(string|number)[]=[10,20,30,40,"10","20"]

let new_nums=[10,20,30,40]//type=number[]
console.log(typeof new_nums);

let new_alphanums=[10,20,30,"this","that"] //though we have not specified here implicitly it is of type (string|number)[]
// new_alphanums=[10,40,false]//this throws error it only accepts string or number

let rgb:[number,number,number]
rgb=[100,300,23]
let user:[string,number,string]//this means that you can inititalize the user with only 1string followed by one number followed by one more string
user=["sachin",50,"mumbai"];
// user=["sachin","mumbai",50]//error
user.push('tendulkar')
console.log(user);

console.log("==================");
// function joinName(firstname?:string,lastname:string){ //this raises an error saying required parameter cannot follow an optional parameter
//     return firstname+lastname;
// }
class GenericNumber<T> {
zeroValue: T;
add: (x: T, y: T) => T;
}









//any
let sample:any 
sample=10
sample="hello"
sample=true 
sample=[10,20,true]

//enum
// enum Color{Red,Blue,Green}
// //it is better to declare enum with uppercase
// let c:Color 
// c=Color.Red
// console.log(c);//0
// c=Color.Blue 
// console.log(c);//1

enum Days{Sun=1,Mon,Tue,Wed,Thu,Fri,Sat}
let d:Days 
d=Days.Mon
console.log(d);

//enum is used to provide a constant to a named_value
enum City{mumbai=100,chennai=150,Delhi=50}
let _c:City
_c=City.chennai
console.log(_c);

//literals 

let webtech:"html"|"css"|"js"
webtech="html"
webtech="css"
// webtech="c++"//this gives error


//type alias
type Alphanum=string|number

let an1:string|number 
let an2:string|number
let an3:Alphanum

type WT="html"|"css"|"js"
let s1:WT
let sw:WT
