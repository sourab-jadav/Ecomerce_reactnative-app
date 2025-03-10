/*let fetchpromise=fetch("https://jsonplaceholder.typicode.com/posts")

fetchpromise.
then((res)=>res.json()).
then((jsondata)=>console.log(jsondata)).
catch((err)=>console.log(err)).
finally(()=>console.log("Completed..."))

console.log("last statment...")*/


let getdata=async ()=>{
    try{
    let res=await fetch("https://jsonplaceholder.typicode.com/posts")
    let jsondata=await res.json()
    console.log(jsondata)
    }
    catch(err)
    {
        console.log(err)
    }
    finally
    {
        console.log("Completed...")
    }

}

getdata()