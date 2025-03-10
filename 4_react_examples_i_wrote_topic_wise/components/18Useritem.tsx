

// import { View,Button,Text } from "react-native"
// export let Useritem=({uitem,uindex,deleteitem,updateitem})=>{
//     return (
//         <View>
//             <Text>
//                 {uitem.uname}| {uitem.location}
//             </Text>
//             <View style={{ flexDirection: "row" }}>
//                 <Button title="delete" onPress={() => deleteitem(uindex)} />
//                 <Button title="update" onPress={()=>updateitem(uindex)}/>
//             </View>
//         </View>
//     )
// }

let add:(n1:number,n2:number)=>void
add=(num1:number,num2:number)=>{
    return num1+num2
}

import { View,Button,Text } from "react-native"
export let Useritem=({uitem,uindex,deleteitem,updateitem,addtofav})=>{
    return (
        <View>
            <Text>
                {uitem.uname}| {uitem.location}
            </Text>
            <View style={{ flexDirection: "row" }}>
                <Button title="delete" onPress={() => deleteitem(uindex)} />
                <Button title="update" onPress={()=>updateitem(uindex)}/>
                <Button title="addtofav" onPress={()=>addtofav(uindex)}/>
            </View>
        </View>
    )
}
