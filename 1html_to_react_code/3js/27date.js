let tdy=new Date()

console.log(tdy.getFullYear());
console.log(tdy.getMonth());
console.log(tdy.getDate());
console.log(tdy.getDay());
console.log(tdy.getHours());
console.log(tdy.getMinutes());
console.log(tdy.getSeconds());
console.log(tdy.getMilliseconds());


let nw=new Date()

// console.log(nw);
// nw.setFullYear(2025)
// nw.setMonth(2025)
// nw.setDate(2025)
// console.log(nw);

let fd= new Date();
fd.setDate(fd.getDate()+7);
console.log(fd);
let ds= new Date().toDateString()
console.log(ds);
let ts=new Date().toTimeString()
console.log(ts);


let ld=new Date().toLocaleDateString()
console.log(ld);

let lt=new Date().toLocaleTimeString()
console.log(lt)

//undefined+number is not a number??

//var is function scoped not block scoped