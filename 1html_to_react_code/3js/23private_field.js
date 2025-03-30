/**
//how to make variable private
//how to make method private
//when to use # sign
 * 
 */
    /**
     * here as you are not using this inside the constructor
     * hence they will be treated as local variables and not assigned to obj itself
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
// let mycar= new Car('honda','city');
// console.log(mycar.nm);//undefined
// console.log(mycar.cnum);//undefined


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
c.displayName()
// console.log(c.#cnum);//not allowed
// console.log(c.#displayCNum());//you cannot access private attributes outside the class

// c.display(); //it works
