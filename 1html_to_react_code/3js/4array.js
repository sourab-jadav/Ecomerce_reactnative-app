// /*
// arrays 
// - it is a container which is used to store more than one value
// - the value inside the array are known as elements
// - in js it is not necessary that all the elements of an array are of the same data type
// - in js arrays begins with a zero index value.
// - an array in js returns object


// 1.Array LIteral
// 2.Array constructor

// */ 
// //Array Literal
// var arr=[]
// console.log(arr);
// console.log(arr.length); //0
// console.log(typeof arr); //object

// var arr = [1,2,3,4,5]
// console.log(arr);
// console.log(arr.length);// 5
// console.log(typeof arr);// object

// var arr = [ "HELLO" ,undefined,null,1,10,5,true,[1,2,3,4]]
// console.log(arr); //[]
// console.log(arr.length);//0
// console.log(typeof arr);//object

// //array using constructor
// var arr= new Array();
// console.log(arr);           //[]
// console.log(arr.length);   //0
// console.log(typeof arr);    //object


// arr[0] = "hello"
// arr[1] = "how are you"
// arr[2] ="fine"
// arr[3]="thank you"
// console.log(arr);  //works
// console.log(arr.length) //4


// var arr= new Array(4);
// console.log(arr);// [ <4 empty items>]
// console.log(arr.length); // 4


// arr[4]="will it work?"
// console.log(arr);// [ <4 empty item>,'Will it work?']
// console.log(arr.length); //5

// arr[1] = "now what will happen?"
// console.log(arr); //[ <1 empty item>,"now what will happen",<2 empty items>,'will it work']
// console.log(arr.length);//5

// var arr = new Array([1,"HELLO",true,null,[1,2,3,4]])
// console.log(arr);//will print the array
// console.log(arr.length);//1
// console.log(arr[0]);


// var arr = new Array(1,"HELLO",true,null,[1,2,3,4])
// console.log(arr);//will print the array
// console.log(arr.length);//5


// var arr= new Array(10,45,true,'HELLO',undefined,null,[1,2,3,4,5])
// console.log(arr);
// console.log(arr.length);
// console.log(arr[0]);
// console.log(arr[2]);
// console.log(arr[4]);
// console.log(arr[1][2]);//undefined
// console.log(arr[2][2]);//undefined
// console.log(arr[4][4]);//cannot read the properties of undefined


//                          //    012345                 0,1,2,3,4
// var arr= new Array(10.45,true,'HELLO',undefined,null,[1,2,3,4,5])
//                     // 0      1    2       3         4       5     
// console.log(arr);// entire array
// console.log(arr.length);//6
// console.log(arr[0][1]);//undefined
// console.log(arr[0][1]);//undefined
// console.log(arr[1][2]);//undefined
// console.log(arr[2][4]);//o
// console.log(arr[5][4]);//5
// console.log(arr[3][2]);//****error*****(trying to read the properties of undefined)
// console.log(arr[4][3]);//***error ****(cannot read the properties of null)
// console.log(arr[5][6]);//undefined
// console.log(arr[6][1]);//** error ***


/**
 * you cannot use subscript [] for negative indexing
 * you have to use at method
 */

//                          //    012345                 0,1,2,3,4
// var arr= new Array(10.45,true,'HELLO',undefined,null,[1,2,3,4,5])
//                     // 0      1    2       3         4       5     
// console.log(arr[0]);//works file
// console.log(arr[5]);//[1,2,3,4,5]
// console.log(arr[-1]);//undefined
// console.log(arr.at(-1))//[1,2,3,4,5]
// console.log(arr.at(-6));//10.45
// console.log(arr.at(-7));//undefined

// var lang= ['Java','Python','Andriod','C','C++']
// 
// console.log(lang);
// lang[3]="typescript"
// lang[4]="javascript"
// console.log(lang);
//
// lang.push("angular");
// console.log(lang);//angular added at the end


// lang.pop()//el removed from the end
// console.log(lang);
// lang.shift()//el removed from the start
// console.log(lang);

// // splice(index,deletecount,elements to be added)
// //doc to be added
// console.log(lang.splice(2,0,"data science")) 
// console.log(lang)
// console.log(lang.splice(2,1)) //it retursn the datascience
// console.log(lang)
// lang.splice(0,3)
// console.log(lang)
// console.log(0,4);
// console.log(lang)
// lang.splice(0,4);//elements starting from 0 to total count 4 will delete


    /**
     * slice returns the copy of the given array without changing the original array
    * 
    * whereas splice does inplace removal and returns the removed element
     */
// var lang = ['java','python','andriod','c','C++']
// var lang1=['kotlin','dart','angular','swift']
// console.log(lang+lang1);
// console.log(lang.concat(lang1));
// // slice(start_index,end_index(exclusive))
// console.log(lang);
// console.log(lang.slice(2));
// console.log(lang);
//
// console.log(lang.slice(0,2));
// console.log(lang);
//

//default parameter for join is ,
//join method also does not modify the array it returns the string

// var arr=["sachin","Ramesh","Tendulkar"]
// console.log(arr.join('i'))
// console.log(typeof(arr.join()));
//

/**
 *NOTE:
 join and slice returns the modified copy
 splice does inplace changes and returns only the remove elements
 */






// var a = ['January','March','April','Tuesday','May','July','Wednesday','Thursday','Friday','August','September','October','Saturday','December','Sunday']
 
// 1. Add an element Monday at the beginning of the array.
// 2. Remove an element from the beginning of the array.
// 3. Add an element 'February' at the first index position.
// 4. Remove an element 'Tuesday' from the array
// 5. Add an element 'June' in between 'May' and "July"
// 6. Remove the elements 'Wednesday' to 'Friday' from the array
// 7. Change the value 'Saturday' to 'November'
// 8. Remove the value Sunday from the array.

// a.unshift('Monday');
// a.shift();
// a.splice(1, 0, 'February');
// a.splice(a.indexOf('Tuesday'), 1);
// a.splice(a.indexOf('July'), 0, 'June');
// a.splice(a.indexOf('Wednesday'), 3);
// a[a.indexOf('Saturday')] = 'November';
// a.splice(a.indexOf('Sunday'), 1);

// Array(9).fill(null) // creates an array os size 9 and fills all the elements to null