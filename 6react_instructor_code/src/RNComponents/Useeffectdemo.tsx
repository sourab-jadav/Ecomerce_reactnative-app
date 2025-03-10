//useEffect() used to handle the side effects
//will get executed after rendering

import { useEffect, useState } from "react"
import { View,Text,Button } from "react-native"

let UseEffectdemo=()=>{
 const[counter,setcounter]=useState(0)
 const[msg,setmsg]=useState("Hello")

useEffect(()=>{console.log("UE1:After Each rendering")})
useEffect(()=>{console.log("UE2:After intial rendering")},[])
useEffect(()=>{console.log("UE3:After counter change")},[counter])

console.log("comp rendering")
return(
    <View>
        <Text>{counter}</Text>
        <Button title="increment" onPress={()=>setcounter(counter+1)} />
        <Text>{msg}</Text>
        <Button title="changemsg" onPress={()=>setmsg(msg+"!")} />
    </View>
)


}

export default UseEffectdemo