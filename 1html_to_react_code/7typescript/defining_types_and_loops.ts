// function myPrint(prod:string){
//     console.log(prod);
// }

function printObj(obj:{name:string,age:number},lastname:string)
{
    console.log(obj.name);
    console.log(obj.age)
    console.log(lastname)
    
}


// function printWithDestructuring({anothername:string,age:number}){//this will not work
//     console.log(anothername);
//     console.log(age);
// }

// function printObj2(obj){
//     console.log(obj.name);
//     console.log(obj.age);
//     // console.log(obj.xyz);//undefined

// }

function printArrayOfObjects(objs:{name:string,age:number}[],lastname:string){
    objs.forEach(obj=>console.log(`Name: ${obj.age}
    Age:${obj.age}`))
}

function printUsingDestructuringInFuncParams({name,age,check}:{name:string,age:number,othername:string,check:boolean}){
        console.log(name)
        console.log(age)
        console.log(we have destructured ${name} ${age} and ${check} from the function);
}
const obj={
    name:'sourab',
    age:25
}
console.log('priting the obj1')
printObj(obj,'jadav')
console.log('printing the obj2')
// printObj2(obj)

//usecases of foreach forof and forin 
//foreach is used for iterating over arrays 
//defects 
//works only on arrays or array-like objects 
//async/await it doesn't handle promises 
//does not allow breaking out of loop  

//for of 
//for iterating over the values of iterable objects(arrays,strings,maps,sets etc)
//works on any iterable object
//alows early exit using break or return 
//does not iterate over object properties (use for...in for that)


//for...in 
//for iterating over the keys (or indices ) of an object or array. 
//Best for accessing properties of objects or indices of arrays 




//array of objects and in each object a key is mappig to another array of objects with each 
//object having properties as name age mobilenumber

//ways of defining type to such objects 
//
//using interfaces 

interface Person{
    name:string,
    age:number,
    mobilenumber:string;
}
interface Group{
    group:string,
    members:Person[];
}

const data:Group[]=[
    {
        group:"Teams A",
        members:[
            {name:'alice',age:25,mobilenumber:'9783947'}
        ]
    }
]

//another way of defining the type is inline type defination
const seconddata:{groupName:string;members:{name:string;age:number;mobileNumber:string}[]}[]=[
    {
        groupName:'telkj',
        members:[
            {
                name:'lksjdf',age:25,mobileNumber:'234234'
            }
        ]
    }
]
