//useEffect() used to handle the side effects(accessing something outside the scope of the component)
//will get executed after rendering.
/**
 *  Q what is a hook in simple terms?
 * Ans: hook is nothing but some special functions that give 
 * special power to the function component
 * 
 * we can control how many times the useEffect() must be exected
 * 
 */

import { useEffect, useState } from "react"
import { View,Text,Button } from "react-native"


// export let UseEffectdemo=()=>{
//     const[counter,setcounter]=useState(0)
//     const[msg,setmsg]=useState("hello")
//     //time taking task here which effect the loading of the composnent
//     return (
//         <View>
//             <Text>{counter}</Text>
//             <Button title="increment" onPress={()=>setcounter(counter+1)}></Button>
//             <Text>{msg}</Text>
//             <Button title="changemessage" onPress={()=>setmsg(msg+"!")}></Button>
//         </View>
//     )
//     console.log("after returning..");//but this statement will not work
// }



/**
 * output you get :
 * com renedering
 * after rendering
 */
// export let UseEffectdemo=()=>{
//     const[counter,setcounter]=useState(0)
//     const[msg,setmsg]=useState("hello")
//     useEffect(()=>{console.log("After rendering");
//     })
//     console.log("com rendering");
//     return (
//         <View>
//             <Text>{counter}</Text>
//             <Button title="increment" onPress={()=>setcounter(counter+1)}></Button>
//             <Text>{msg}</Text>
//             <Button title="changemessage" onPress={()=>setmsg(msg+"!")}></Button>
//         </View>
//     )
//     console.log("after returning..");//but this statement will not work
// }


export let UseEffectdemo=()=>{
    const[counter,setcounter]=useState(0)
    const[msg,setmsg]=useState("hello")

    useEffect(()=>{console.log("UE1:After Each rendering")});
    useEffect(()=>{console.log("UE2:After initial render")},[]);
    useEffect(()=>{console.log("UE3:After counter change")},[counter]);
    return (
        <View>
            <Text>{counter}</Text>
            <Button title="increment" onPress={()=>setcounter(counter+1)}></Button>
            <Text>{msg}</Text>
            <Button title="changemessage" onPress={()=>setmsg(msg+"!")}></Button>
        </View>
    )
    console.log("after returning..");//but this statement will not work
}