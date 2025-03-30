/**
 * an object is a collection of key-value pairs, where each key is known as property.
 * In objects keys are basically strings, whereas the value can be any type of data including other 
 * objects, functions etc.
 * It is used to store and manage the data in more structured way
 * 1.object literal
 * 2.using constructor
 */
// var obj={}
// console.log(obj);
// console.log(typeof obj);//object


var obj1={
    sachin :10,
    virat:18,
    'int cent' : 181
}
// console.log(obj1);
// console.log(obj1.sachin);
// console.log(obj1['virat']);
//
// obj1.role='Captain & opening Batsman'
// console.log(obj1);
//
// console.log('role' in obj1);
// console.log('sachin' in obj1);
// console.log('rahul' in obj1);

// delete obj1 .sachin //this deletes the property sachine
// delete obj1  //syntaxError delete of an unquilified identifier 
// console.log(obj1);//you cannot delete entire object with the delete keyword
// //you cannot use . notation when there is any special characters in the variable name
// //or when you are accessing the object dynamically
// //


// var cric =new Object()
// console.log(cric);
// console.log(typeof cric);

// cric.dravid=5
// cric.bumrah=93
// cric.yuvraj=12
// console.log(cric);


// let pd={
//     name: 'sachin tendulkar',
//     team:'INDIA',
//     stats:{
//         runs:34670,
//         hnds:100,
//         awrds:'BharatRatna',
//         role:'mentor of MI'
//     }
// }
// console.log(pd.name);
// console.log(pd.team);
// console.log(pd.stats.awrds);


// var obj2 = {
//     add :function(a,b){
//         console.log(a+b);
//     },
//     div(a,b){
//         return a/b;
//     }
// }

// obj2.add(40,50);
// console.log(obj2.div(50,10));


/** 
 * there is an object 
 * 
 */

var obj1=[
    {
        id:1,
        name:"firstname",
        age:45,
    },{
        id:2,
        name:"second name",
        age:5,
    },{
        id:3,
        name:"third name",
        age:55,
    }
]

