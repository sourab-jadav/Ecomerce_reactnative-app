/**
 * spread operator in js
 */

// var l = ['C','C++','java']
// var la=[l,'java','php','.net']
// var lan=['Angular','React','Nodejs','javascript','typescript']
// var lang=[...la,'python',...lan,'data science','kotlin']
// console.log(l);
// console.log(la);
// console.log(lan);
// console.log(lang);

// var ob={
//     fnm:'sachin',
//     lnm:'tendulkar'
// }
// console.log(ob)

// var ob1={
//     ...ob,
//     cnt:100,
//     jno:10
// }
// console.log(ob1);

/**
 * can we have more than 1 spread operators in js?
 * Ans:- Yes.
 */

// var ob={
//     fnm:'sachin',
//     lnm:'tendulkar'
// }
// var obj={
//     kn:'God of Cricket',
//     nn:'Master Blaster'
// }
// var obj2={
//     ...ob1,
//     ...obj,
//     awards:'BharatRatna',
//     role:'Mentor of MI'
// }
// console.log(obj2)

/**
 * can we use it with function ?
 * Ans:- yes
 */

function mul(a,b,c,d){
    return a*b*c*d;
}
var num=[10,5,8,9]
console.log(mul(...num));
