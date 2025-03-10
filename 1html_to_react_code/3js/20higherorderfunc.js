let products=["mobile","laptop","mouse","monitor"]


let result=products.find((item)=>item.startsWith("m"))//return first matched items

/**
 * mobile --> (mobile)=>mobile.startswith("m")=false
 * laptop--> (laptop.startswith("l"))=true --return laptop
 */
console.log(result);
let filtereditems=products.filter((item)=>item.startsWith("m"))
console.log(filtereditems);


/**
 * map function is used to transform the items
 */
let transformeditems=products.map((item)=>item.toUpperCase())//this creates a new array
console.log(transformeditems);


/**
 * let's say i want to transform the alternate items
 */
let alt_items=products.map((item,index)=>{
    if(index%2==0){
        return item.toUpperCase()
    }else{
        return item
    }
})
console.log(alt_items);

/**
 * performing the crud operations on array
 */

//insertion
//imure changes or mutation -->chaing the value only not ref
products.push("deskotp")
console.log(products);


//pure changes -->changing both value and ref
products=[...products,"keyboard"]//4000
console.log(products);
//react will only render when there is a change in reference


//delete 
//these functions are working on the existing array 
//hence they are impure changes
products.pop() 
products.splice(1,1)


let i=products.indexOf("laptop")
products.splice(i,1)

//let's convert this into pure changes
//pure changes 
let newlist=products.filter((item)=>item!='laptop')//5000
products=newlist


//update 
//impure changes 
let item_index=products.indexOf("monitor")
products[item_index]="desktop monitor"



//this is pure change
let updatedlist=products.map((item)=>{
    if(item=='monitor'){
        return 'desktop monitor'
    }else{
        return item
    }
})
products=updatedlist//here the value and reference is changed