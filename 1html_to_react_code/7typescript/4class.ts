//you can use the interface to create multiple objects with similar defination



class Human{
    private fname:string//you can access only within the class by default everything is public
    private lname:string 
    public h_age:number
    location:string
    constructor(f_name,l_name,_age,_loc){
        this.fname=f_name 
        this.lname=l_name 
        this.age=_age  //this is callig the set method of age here
        this.location=_loc
    }

    fullname(){
        return this.fname+"-"+this.lname
    }
    /**
     * accessing the attributes with getters and setters
     */
    set age(newage){
        if (newage>0 || newage<100) {
            this.h_age=newage;
        }
    }
    get age(){
        return this.h_age
    }
}

let h1:Human=new Human("sachin","tendulkar",50,"mumbai")
console.log(h1);
// console.log(h1.fname);//error
// h1.age=80 //h1.age(80)
// h1.age=100//you can access the attributes outside the class as well
console.log(h1.age);//in the background it will call h1.age()
console.log(`printing the age : ${h1.age}`);

console.log("the h1 age value is ",h1.h_age);



console.log(h1.fullname());


class Employee extends Human {
    eid:number 
    salary:number
    exp:number 
    constructor(f_name,l_name,_age,_loc,id,sal,exp){
        //if you are using inheritence means super is mandatory 
        //and super must be the first statemetn in the constructor
        super(f_name,l_name,_age,_loc)
        this.eid=id 
        this.salary=sal;
        this.exp=exp
    }
    empdetails=()=>{
        return `I am ${this.fullname()}  from ${this.location} having ${this.exp} year of exp with salary of ${this.salary}`
    }
}

let e1=new Employee("virat","kholi",34,"mumbai",12,5000,5)
console.log(e1.empdetails());

// template string in js