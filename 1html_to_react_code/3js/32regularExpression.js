/**
 * Patterns are used to match character combinations in strings
 * It is useful for searching,matching and manipulating strings
 * 
 * js provides RegExp for creating regular expressions
 * 
 * test() - it will search for a string and return true or false.
 * 
 * flags
 * 
 * g: global search
 * i: case sensity search
 * m: multiline search
 * 
 * 1. Literal Syntax
 *      
 *  let regex = /pattern/flags;
 * e.g. let regex = /world/i;
 * 
 * 2. Constructor
 *  
 *  let regex = new RegExp('pattern','flags')
 *  eg. let regex = new RegExp('Hello','g')
 */

let r = /hello/i;
let s="Hello, World, Hello Everyone"
let op = r.test(s)
console.log(r)
console.log(op)