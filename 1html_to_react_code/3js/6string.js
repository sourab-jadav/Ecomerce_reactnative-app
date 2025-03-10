
/**
 * String is a primitve datatype
 * it is a sequence of characters
 * in js index starts at zero
 */


var nm="sachin"
var snm=" tendulkar"
// console.log(nm[25]);  //in this case it prints undefined
// console.log(nm.charAt(25)); //in this case it prints nothing


// console.log(nm+snm);
// console.log(nm.concat(snm));


// var lang="java python"
// console.log(lang.length);
// console.log(lang.indexOf('P')); //-1
// console.log(lang.indexOf('p'));//5
// console.log(lang.indexOf('Java'));//0
// console.log(lang.indexOf('a'));//1
// console.log(lang.lastIndexOf('a'));//3



// var r="jeve"
// var r1="sorilt"
// var r2="sachin sharma"
// console.log(r.replace("e","a"));//first occurence of e is replaced with a
// console.log(r.replaceAll('o','c').replace("l","p"));//all occurences of e is replaced with a
// console.log(r2.replace("sharma","tendulkar"));

// var prov="action speaks bettern than words"
// var prov1="slow and steady wins the race."

// console.log(prov.endsWith('words.'));//f
// console.log(prov1.startsWith("Slow"));//t
// console.log('tendulkar'.includes('end'));

// // split method 
// var s1='This is how split works in js'
// console.log(s1.split(''));


// var fruit='apple'
// console.log(fruit);
// fruit.replace('p','e');
// console.log(fruit);


// var s1='This is how split works in js'
// console.log(s1.split('i'));

// var nm="sachin"
// var snm="tendulkar"
// var unm="god of cricket."

// console.log(nm+" "+snm+" is known as "+unm);
// console.log(nm,snm,'is known as',unm);
// console.log(`${nm} ${snm} is known as ${unm}`);




var lang = 'java python'
// console.log(lang.slice(5));  //python
// console.log(lang.slice(0,4));//java

// console.log(lang.substring(5));//python
// console.log(lang.substring(0,4));//java

console.log("something");
console.log(lang.slice(4,0));//prints empty 
console.log(lang.substring(4,0));//it reverses the the values to //(0,4) it prints java
