/**
//how to make variable private
//how to make method private
//when to use # sign
 * 
 */
// class Car{
//     constructor(nm,cnum){
//         nm=nm;
//         cnum=cnum;
//     }
//     displayName(){
//         return `${num}`
//     }
//     display(){

//     }
// }

// var c = new Car('Maruti','MH12345')
// c.displayName()

// class Car{
//     #cnum;//use # to make the attribute private
//     constructor(nm,cnum){
//         this.nm=nm;
//         this.#cnum=cnum;
//     }
//     displayName(){
//         return `${this.num}`
//     }
//     #displayCNum(){
//         return this.cnum
//     }
//     display(){
//         console.log(this.#displayCNum());
        

//     }
// }

// var c = new Car('Maruti','MH12345')
// c.displayName()
// console.log(c.cnum);//this works
// console.log(c.displayCNum());



class Car{
    #cnum;//use # to make the attribute private
    constructor(nm,cnum){
        this.nm=nm;
        this.#cnum=cnum;
    }
    displayName(){
        return `${this.num}`
    }
    #displayCNum(){
        return this.#cnum
    }
    display(){
        console.log(this.#displayCNum());
    }
}

// var c = new Car('Maruti','MH12345')
// c.displayName()
// console.log(c.#cnum);
// console.log(c.#displayCNum());

c.display(); //it works
