/**
 * destructuring
 * - it is a way of unpacking the values.
 * - unpacked values or elements could be assigned to other variables.
 */

// var arr=[10,40,'javascript',null,true,undefined]
// var[v1,v2,v3,v4,v5,v6,v7]=arr 
// console.log(v1);
// console.log(v2);
// console.log(v3);
// console.log(v4);
// console.log(v5);
// console.log(v6);
// console.log(v7);


// var arr=[10,40,'js',null,true,undefined]
// var[v1,v2,...v4]=arr //here it is acting as rest parameter not as spread operator
// console.log(v1);
// console.log(v2);
// console.log(v4);



// var obj={
//     fnm:'sachin',
//     lnm:'tendulkar'
// }
// console.log(obj);
// var{fnm,lnm}=obj 
// console.log(fnm)
// console.log(lnm)

// var{fnm:f,lnm:l}=obj
// console.log(f);
// console.log(l);


function myfunc(){
    return [40,50,80,90]
}
var[a,b,c,d]=myfunc()
var[...e]=myfunc()
console.log(a)
console.log(b)
console.log(c)
console.log(d)
console.log(e);
