/**
 * in js static members are classs members
 * they are not bound to the instance of the class but bound to the class itself.
 * they can be accessed by using classname instead of object.
 */

class Calc{
    objv=90
    static z=10
    
    static add(a,b){
        console.log("Addition is : "+(a+b));
    }
    static mul(a,b){//you cannot access the static methods by using the object of a class
        //you can only access them with classname
        console.log("multiplication is : "+(a*b));
    }
}
var obj = new Calc();
// obj.add(40,50);//will not work
// obj.mul(20,10);will not work