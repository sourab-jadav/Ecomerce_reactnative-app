function echo<T>(x:T):T{
    return x;
}
class Genericcls<T>{
    value:T 
    constructor(v:T){
        this.value=v 
    }
    echo():T 
    {
        return this.value
    }
}
console.log(echo<number>(10));
console.log(echo<string>("this is the first string"));
console.log(echo<string>("another game of thrones"));
console.log(echo(true));//we are not saying explictly here

// let c1:Genericcls<number>=new Genericcls<number>(10)
let c1:Genericcls<number>=new Genericcls(10)
console.log(c1.echo());