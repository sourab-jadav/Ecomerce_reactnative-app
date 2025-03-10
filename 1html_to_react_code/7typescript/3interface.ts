let user1:{name:string,
    age:Number,
    location:string
    hobby?:string//optional attribute
}
user1={name:"sachin",
    age:50,
    location:"mumbai",
}
//interface
//it's like a structure in c
interface Product{
    name:string,
    brand:string,
    price:number,
    instock:boolean
    comments?:string[]
    getTitle:()=>string
}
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
// let p2:Product={
//     name:"laptop",
//     brand:"dell",
//     price:1,
//     instock:false,
//     getTitle:()=>{//arrow function
//         console.log(this);//this will display {}(empty)
//         return this.name+"|"+this.brand//here we get undefined | undefined
//     }
// }
//this is the only case
//arrow function does not remember the location where it is created
// console.log(p2.getTitle());


// now why we should go for a class because it does not contain defination for the function
// so you have to repeat the logic every time you create an object 


