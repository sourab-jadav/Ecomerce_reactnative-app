//in js the output are as follows
// function add(x,y){
//     return (x+y)
// }

// console.log(add(10,20));
// console.log(add(10,"20"));
// console.log(add(10));//10+undefined=>NaN
// console.log(add());//NaN


function sum(x:number,y:number):number{
    return(x+y)
}
console.log(sum(10,20));//30
// console.log(sum(10,"20"));//will not compile successfully
// console.log(sum(10))//error
// console.log(sum())//error

function fullname(firstname:string,lastname?:string,middlename?:string){//optional parameters
    return firstname+" "+(middlename?middlename:"-")+" "+lastname
}
fullname("sachin","tendulkar","ramesh")//sachin ramesh tendulkar
console.log(fullname("virat","kholi"));
console.log(fullname("rohit"));

// function discount(price:number,dis_per:number):number{
//     return price-(price*dis_per)
// }
// console.log(discount(100,0.1));


function discount(price:number,dis_per:number=0.05):number{//default value 
    return price-(price*dis_per)
}
console.log(discount(100,0.1));
console.log(discount(80));

let sub:(x:number,y:number)=>number
// sub=(num1:number,num2:number)=>num1-num2

// sub=(num1:number,num2:string)=>{return num1-num2}//it throws error as it does not follow the function declaration

//if you don't mention the datatype by default it will consider as any
let mul:(x:number,y:number)=>number
mul=function(n1:number,n2:number)
{
    return n1*n2;
}


function addnew(...nums:number[]){
    let total=0
    console.log(nums);
    
    for(let i=0;i<nums.length;i++){
        total+=nums[i];
    }
    console.log(total);
}

addnew(10)
addnew(10,20)
addnew(10,20,30)
