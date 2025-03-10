import { useEffect, useState } from "react";
import { View,Text } from "react-native";
import { FlatList } from "react-native";

// export let Postlist=()=>{
//     const [postlist,setlist]=useState([])

//     fetch("https://jsonplaceholder.typicode.com/posts") 
//     .then((res)=>res.json()) 
//     .then((jsondata)=>setlist(jsondata))
//     .catch(err=>console.log(err))

//     return (
//         <View>
//             <FlatList
//             data={postlist}
//             renderItem={({item})=><View><Text>{item['title']}</Text></View>}
//             />

//         </View>
//     )
// }


//Postlist()=>postlist[]=useState()=>fetch()=>render postlist[]=>setlist(jsondata)
//Postlist()=>postlist[data]=>fetch()=>render postlist[data]
//                          =>=>setlist(jsondata)
//Postlist()=>postlist[data]=>fetch()=>render postlist[data]
//                          =>=>setlist(jsondata)
//Postlist()=>postlist[data]=>fetch()=>render postlist[data]
//                          =>=>setlist(jsondata)
//Postlist()=>postlist[data]=>fetch()=>render postlist[data]
//                          =>=>setlist(jsondata)



export let Postlist=()=>{
    const [postlist,setlist]=useState([])

    useEffect(()=>{
        fetch("https://jsonplaceholder.typicode.com/posts")
            .then((res) => res.json())
            .then((jsondata) => setlist(jsondata))
            .catch(err => console.log(err))
    },[])


    return (
        <View>
            <FlatList
            data={postlist}
            renderItem={({item})=><View><Text>{item['title']}</Text></View>}
            />
        </View>
    )
}