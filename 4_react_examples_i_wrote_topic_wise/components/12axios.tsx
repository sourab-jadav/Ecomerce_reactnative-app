import { useState } from "react";
import { View,Text, TouchableOpacity, TextInput } from "react-native";
import { ActivityIndicator } from "react-native";
import { FlatList } from "react-native";
import { useEffect } from "react";
import axios from "axios";
import { Button } from "react-native";
import { Courseform } from "./13Courseform";
//the fetch function will return the data in the form of 
//promise 
//whereas the axios will return directly the data in the form of json
// export let Axiosdemo=()=>{
//     const [postlist,setlist]=useState([])
//     const [isloading,setloading]=useState(true)
//     useEffect(()=>{
//         axios.get("https://jsonplaceholder.typicode.com/posts") 
//         .then((res)=>setlist(res.data))
//         .catch(err=>console.log(err))
//         .finally(()=>{setloading(false)})
//     },[])
//     return (
//         <View>
//             {
//                 isloading && <ActivityIndicator 
//             color={"blue"}
//             size={"large"}
//             />

//             }
//             <FlatList
//             data={postlist}
//             renderItem={({item})=><View><Text>{item['title']}</Text></View>}
//             />
//         </View>
//     )
// }


/**
 * using the async await
 * and passing params to the server
 */
// export let Axiosdemo=()=>{
//     const [postlist,setlist]=useState([])
//     const [isloading,setloading]=useState(true)
//     // useEffect(()=>{
//     //     axios.get("https://jsonplaceholder.typicode.com/posts") 
//     //     .then((res)=>setlist(res.data))
//     //     .catch(err=>console.log(err))
//     //     .finally(()=>{setloading(false)})
//     // },[])
//     useEffect(()=>{
//         getdata()
//     },[])
//     let getdata=async ()=>{
//         let post_id=1
//         let i_d=2
//         try{
//             let res = await axios.get("https://jsonplaceholder.typicode.com/posts")
//             // await axios.get("https://jsonplaceholder.typicode.com/comments",{params:{
//             //     postId:post_id,
//             //     id:i_d
//             // }})
//             setlist(res.data)
//         }catch(err){
//             console.log(err);
//         }finally{
//             setloading(false);
//         }
//     }
//     return (
//         <View>
//             {
//                 isloading && <ActivityIndicator 
//             color={"blue"}
//             size={"large"}
//             />

//             }
//             <FlatList
//             data={postlist}
//             renderItem={({item})=><View><Text>{item['title']}</Text></View>}
//             />
//         </View>
//     )
// }


/**
 * let's see how to create a post request
 */
// export let Axiosdemo=({navigation})=>{
//     const [postlist,setlist]=useState([])
//     const [isloading,setloading]=useState(true)
//     const [isposting,setposting]=useState(false)
//     const [isdisable,setdisable]=useState(false)
//     const [searchitem,setitem]=useState('');
//     let postdata=()=>{
//         let course={
//             coursename:"React native",
//             coursedate:"17-12-24",
//             msg:"React Native is good for mobile apps"
//         }
//         setposting(true)
//         setdisable(true)
//         axios.post("https://trainingdata-13117.firebaseio.com/courses.json",course)
//         .then((res)=>{console.log(res.status)
//             alert("data posted successfully")
//         })
//         .catch((err)=>console.log(err))
//         .finally(()=>{
//             setposting(false)
//             setdisable(false)
//         })

//     }
//     return (
//         <View>

//             <TextInput value={searchitem}
//             onChangeText={setitem}/>

//             <Button title="Goto Course" onPress={()=>{navigation.navigate('Courseform')}}/>
//             <TouchableOpacity
//             disabled={isdisable}
//             style={{backgroundColor:"cadetblue",padding:10,alignItems:"center"}}
//             onPress={postdata}
//             >
//                 {
//                     isposting&&
//                 <ActivityIndicator
//                     color={"blue"}
//                     size={"small"}
//                 />

//                 }

//                 <Text>Post data</Text></TouchableOpacity>
//             <FlatList
//             data={postlist}
//             renderItem={({item})=><View><Text>{item['title']}</Text></View>}
//             />
//         </View>
//     )
// }

/**
 * what if the response has only one object
 * until now we used flatlist to traverse through the array of objects
 * if the response has only one object then you dn't need to use flatlist 
 * 
 */



export let Axiosdemo=({navigation})=>{
    const [postlist,setlist]=useState([])
    const [isloading,setloading]=useState(true)
    const [isposting,setposting]=useState(false)
    const [isdisable,setdisable]=useState(false)
    const [searchitem,setitem]=useState('');
    let postdata=()=>{
        let course={
            coursename:"React native",
            coursedate:"17-12-24",
            msg:"React Native is good for mobile apps"
        }
        setposting(true)
        setdisable(true)
        axios.post("https://trainingdata-13117.firebaseio.com/courses.json",course)
        .then((res)=>{console.log(res.status)
            alert("data posted successfully")
        })
        .catch((err)=>console.log(err))
        .finally(()=>{
            setposting(false)
            setdisable(false)
        })

    }
    let search_item=async()=>{
        try{
            let res = await axios.get(`https://jsonplaceholder.typicode.com/comments`)
            setlist(res.data)
        }catch(err){
            console.log(err);
        }finally{
            setloading(false)
        }
    }
    return (
        <View>

            <TextInput value={searchitem}
            onChangeText={setitem}/>

            <Button title="Goto Course" onPress={()=>{navigation.navigate('Courseform')}}/>
            <TouchableOpacity
            disabled={isdisable}
            style={{backgroundColor:"cadetblue",padding:10,alignItems:"center"}}
            onPress={postdata}
            >
                {
                    isposting&&
                <ActivityIndicator
                    color={"blue"}
                    size={"small"}
                />

                }

                <Text>Post data</Text></TouchableOpacity>
            <FlatList
            data={postlist}
            renderItem={({item})=><View><Text>{item['title']}</Text></View>}
            />
        </View>
    )
}