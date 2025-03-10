/**
 * modules are a way to organize and encapsulate code inot seperate files, making it easier to manage, maintain and reuse our code.
 * 
 * There are two keywords which are used to take the code from one file ot the other, they are export and import
 * 
 * It helps us to manage the code in more easy way, we can export classes,objects, functions etc 
 * 
 * 1.Name export(it allows us to export multiple items from a module)
 *      * when we import named exports we need to mathcht the names exactly and they should be i crulty brackets
 * 2.default export (it allows to export single values from a modules)
 *  - when we import default exports the single imported can be in any name of our choice
 */

export default function add(a,b){
    return a+b
}

export function mul(){
    return a*b
}