/*
-it is a light weight interpreted porgramming language primarly used for creating interactive and dynamic content on web page


- client side scripting,which runs directly in the browser, enabling real-time updates without 
refreshing the page.

- it is helful when we want to respond to user actions like clicks, form submission, keyboard inputs etc


- it will alow us to manipulate the HTML and CSS to change the content and styles on the fly usig DOM API's 


- it follows and implements ECMAScript specification

- it is primarly used in web brwsers but can also be used on servers(node.js)

- what is dynamic typing
let a=10
lg(a)
a="this"
lg(a)
means you can have any type of value in a variable 
since there is more room for flexibility but it comes with a cost of commiting mistakes


<script> tag
*/

v1="hello everyone";

console.log(v1);

// you can begin your variable name is $,_
_v= "welcome to the js learning"
console.log(_v);// this works

$V="will this work"
console.log($V);//this works as well

v11="Numberic value in variable name is fine"
console.log(v11);


//only $ and _ are allowed others are not allowed
//number is not allowed at the beginning rest places it is allowed
/*
1. $1v          valid
2. my-var       invalid
3. _v1_$        valid
4. myvar22      valid
5. myvar!       invalid
6. 1V           invalid
7. myv#         invalid
8. m_v_$_1      valid
*/