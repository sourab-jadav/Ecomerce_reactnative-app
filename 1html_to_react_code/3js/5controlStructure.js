/**
 * undefined+Number =>NaN
 * undefined+"ABC"=> undefinedABC
 * 
 */


// let selection =3
// let food=undefined;
// switch (selection) {
//     // here once the match is found the next statement will automatically get's executed 
//     // without checking the case until the break is arrived
//     case 3:
//         food="punjabi"
//         console.log('inside the case 1');
//     case 7:
//         food='chainese';
//         console.log('inside the case 3');
//     case 45:
//         food="south indian";
//         console.log('inside the case 2');
//         break
//     default:
//         food="invalid selection"
//         console.log('default statement got executed');
//         break;
// }
// output: inside the case 1 ; inside the case 3 ; inside the case 2


/**
 * here if
 *  the selection values is 20
         * the output is 
         * default statement got executed
         * inside the case 1
         * inside the case 3
    if the selection value is 3
        output:
        inside the case 1 
        inside the case 3
 */
// let selection =3
// let food=undefined;
// switch (selection) {
//     // here once the match is found the next statement will automatically get's executed 
//     // without checking the case until the break is arrived
//
//     // the traversal will be 
//     // first check the case statements if any match is found then it starts executing the lines until the break has arrived
//     // here it will not execute the default statement as it is above the case that is matched
//     default:
//         food="invalid selection"
//         console.log('default statement got executed');
//     case 3:
//         food="punjabi"
//         console.log('inside the case 1');
//     case 7:
//         food='chainese';
//         console.log('inside the case 3');
//         break;
//     case 45:
//         food="south indian";
//         console.log('inside the case 2');
//         break
// }
// output: inside the case 1; inside the case 3


// let selection =3
// let food=undefined;
// // in case of strings the scenario is same as well
// switch (selection) {
//     default:
//         food="invalid selection"
//         console.log('default statement got executed');
//     case "that":
//         food="punjabi"
//         console.log('inside the case 1');
//     case 7:
//         food='chainese';
//         console.log('inside the case 3');
//     case 45:
//         food="south indian";
//         console.log('inside the case 2');
// }
// // output: default statement got executed ;inside the case 1 ; inside the case 3; inside the case 2


// let selection =3
// let food=undefined;
// // in case of strings the scenario is same as well
// switch (selection) {
//     default:
//         food="invalid selection"
//         console.log('default statement got executed');
//         break;
//     case "that":
//         food="punjabi"
//         console.log('inside the case 1');
//     case 7:
//         food='chainese';
//         console.log('inside the case 3');
//     case 45:
//         food="south indian";
//         console.log('inside the case 2');
// }
// // output: default statement got executed ;


/**
 * truthy and falsy values 
 * 
 * truth:-
 *      - non empty string,non zero number ,objects({}),arrays([]),functions(function(){}),
 *        Symbols(Symbol()) Date(new Date()) BigInt values(other then 0n )
 * 
 * false:-
 *      - 0 and -0
 *      - false
 *      - 0n(BigInt zero)
 *      - ""
 *      - undefined
 *      - NaN
 *      - null
 */

// if([]){
//     console.log("it is true");
// }
// if (null) {
//     console.log("null is truthy value")
// }
// if (0n) {
//     console.log('we are 10n')
// }

/**
 * NaN properties and behaviours
 */

// Understanding NaN in JavaScript
// In JavaScript, NaN stands for "Not-a-Number" and is a special value that indicates a failed operation on numbers. It is a property of the global object, meaning it is available in the global scope. The NaN property is the same as Number.NaN and is non-writable, non-enumerable, and non-configurable

// When NaN is Returned

// There are several scenarios where NaN is returned:
// Failed Number Conversion: For example, parseInt("blabla") or Number(undefined)

// Math Operations: Operations where the result is not a real number, such as Math.sqrt(-1)
// Indeterminate Forms: Examples include 0 * Infinity, 1 ** Infinity, Infinity / Infinity, and Infinity - Infinity
// Invalid Operands: Using NaN as an operand in expressions like 7 ** NaN or 7 * "blabla"
// Invalid Values: Representing invalid values as numbers, such as new Date("blabla").getTime()

// Properties and Behavior of NaN
// NaN is of type number: console.log(typeof NaN); // "number"
// NaN is one of the falsy values in JavaScript.
// NaN is unique in that it is not equal to itself: NaN === NaN; // false Number.NaN === NaN; // false
// Checking for NaN
// To check if a value is NaN, you can use the isNaN() or Number.isNaN() functions:
// isNaN(): Returns true if the value is NaN or will be NaN after coercion to a number. isNaN("hello world"); // true
// Number.isNaN(): Returns true only if the value is currently NaN. Number.isNaN("hello world"); // false
console.log(isNaN("this is hello")) //true  as it will be NaN after coercion to a number
console.log(isNaN(45))//false as it will not be NaN after coercision to a number
console.log(Number.isNaN(Number("chekcing one one")))//true
console.log(Number.isNaN("chekcing one one"))//false


// Additionally, you can perform a self-comparison to check for NaN:
// function valueIsNaN(v) {
// return v !== v;
// }
// valueIsNaN(NaN); // true
// valueIsNaN(1); // false
// Handling NaN

// When dealing with NaN, it is good practice to verify the result of operations that may produce NaN and handle it appropriately. For example, when parsing numbers:
// const input = 'X100';
// let num = parseInt(input);
// if (isNaN(num)) {
// num = 0;
// }
// console.log(num); // 0
// Examples of NaN in Operations
// Parsing Numbers: const input = 'X100'; const num = parseInt(input); console.log(num); // NaN
// Using Undefined as an Operand: console.log(undefined * 2); // NaN
// Using NaN as an Operand: const result = 10 + 1 / NaN; console.log(result); // NaN
// Indeterminate Forms: const result = 10 + 0 / 0; console.log(result); // NaN
// Invalid Arguments in Math Functions: const result = Math.sqrt(-1); console.log(result); // NaN
// In summary, NaN is a special value in JavaScript that indicates a failed operation on numbers. It is important to check for NaN and handle it appropriately to avoid unexpected results in your code



/**
 * NOTE:
 * 1 -> two NaN values are never equal
 */