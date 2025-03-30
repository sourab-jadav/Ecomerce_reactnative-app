// for loop
/**
 * break;continue
 */


// var arr=['java','python','andriod','c','c++'];
// for (let index = 0; index < array.length; index++) {
//     const element = array[index];
// }

// for(let ae of arr){
//     console.log(ae);
// }


var obj={sachin:10,yuvraj:12,virat:18,rohit:45,bumrah:93,dhoni:7}
console.log(obj);
// for(var k in obj)
//     console.log(`${k} ${obj.k}`); //this obj.k will not work here
for(var k in obj)
    console.log(`${k} ${obj[k]}`); //this will work
/**
 * deleting the object
 */
// delete obj 
// console.log(obj); //not possible

for(var k in obj){
    delete obj[k]
}

console.log(obj);

    
