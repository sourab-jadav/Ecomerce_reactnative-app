
// import { useState } from "react"
// import { View,Button,Text,FlatList } from "react-native"

// let users=[{id:1,uname:"sachin",location:"mumbai"},
//     {id:2,uname:"virat",location:"pune"},
//     {id:3,uname:"pune",
//         location:"ranchi"
//     }
// ]

// let Cruddemo=()=>{

//     const[userlist,setusers]=useState(users)

//     let adduser=()=>{
//         let user={id:45,uname:"Rohit",location:"mumbai"}
//         setusers([...userlist,user])
//         console.log(userlist);
        
//     }

//     let deleteUser=(userindex:number)=>{
//         let newlist=userlist.filter((item,index)=>index!=userindex)
//         setusers(newlist)
//     }

//     let updateuser=(userindex:number)=>{
//         let updatelist=userlist.map((item,index)=>{
//             if(index===userindex){
//                 item.uname="mr"+item.uname
//                 return item
//             }else{
//                 return item
//             }
//         })
//         setusers(updatelist)
//     }


//     return (
//         <View>
//             <Button title="Add User" onPress={adduser}/>
//             <FlatList 
//             data={users}
//             renderItem={({item,index})=><View><Text>
//                 {item.uname}| {item.location}
//                 </Text>
//                 <View style={{flexDirection:"row"}}>
//                     <Button title="delete" onPress={()=>deleteUser(index)}/>
//                     <Button title="update"/>
//                 </View>
//                 </View>}
//             />
//         </View>
//     )


// }




// import { useState } from "react"
// import { View,Button,Text,FlatList } from "react-native"
// import { Useritem } from "./18Useritem"

// let users=[{id:1,uname:"sachin",location:"mumbai"},
//     {id:2,uname:"virat",location:"pune"},
//     {id:3,uname:"pune",
//         location:"ranchi"
//     }
// ]

// let Cruddemo=()=>{

//     const[userlist,setusers]=useState(users)

//     let adduser=()=>{
//         let user={id:45,uname:"Rohit",location:"mumbai"}
//         setusers([...userlist,user])
//         console.log(userlist);
        
//     }

//     let deleteUser=(userindex:number)=>{
//         let newlist=userlist.filter((item,index)=>index!=userindex)
//         setusers(newlist)
//     }

//     let updateuser=(userindex:number)=>{
//         let updatelist=userlist.map((item,index)=>{
//             if(index===userindex){
//                 item.uname="mr"+item.uname
//                 return item
//             }else{
//                 return item
//             }
//         })
//         setusers(updatelist)
//     }


//     return (
//         <View>
//             <Button title="Add User" onPress={adduser}/>
//             <FlatList 
//             data={users}
//             renderItem={({item,index})=><Useritem 
//             uitem={item}
//             uindex={index}
//             deleteitem={deleteUser}
//             updateitem={updateuser}/>
//         }
//             />
//         </View>
//     )


// }



import { useEffect, useState } from "react"
import { View,Button,Text,FlatList } from "react-native"
import { Useritem } from "./18Useritem"
import { Favouritelist } from "./19FavouriteList"
// import { Font } from 'expo-font'
import { Ionicons } from "@expo/vector-icons"
let users=[{id:1,uname:"sachin",location:"mumbai"},
    {id:2,uname:"virat",location:"pune"},
    {id:3,uname:"pune",
        location:"ranchi"
    }
]

export let Cruddemo=()=>{

    const[userlist,setusers]=useState(users)

    useEffect(()=>{
        async function loadFont(){
        await Font.loadAsync({'CustomFont':require('./assets/fonts/CustomFont.ttf')})
        }
        loadFont()
    },[])

    let adduser=()=>{
        let newuser={id:45,uname:"Rohit",location:"mumbai"}
      setusers([...userlist,newuser])
      console.log(userlist);
      
        
    }

    let deleteUser=(userindex:number)=>{
        let newlist=userlist.filter((item,index)=>index!=userindex)
        setusers(newlist)
    }

    let updateuser=(userindex:number)=>{
        let updatelist=userlist.map((item,index)=>{
            if(index===userindex){
                item.uname="mr"+item.uname
                return item
            }else{
                return item
            }
        })
        setusers(updatelist)
    }

    let addtoFavourite=(userindex:number)=>{
        let useritem=userlist[userindex]
        Favouritelist.push(useritem)
    }


    //you can also work on search operation 

    function handleSearch(searchitem:string){
        const updated=userlist.filter((item,index)=>item.uname.includes(searchitem))
        setusers(updated)
    }

    return (
        <View>
            <Ionicons name="people-circle" size={30} color={"cadetblue"}/>
            <Button title="Add User" onPress={adduser}/>
            <FlatList 
            data={userlist}
            renderItem={({item,index})=><Useritem 
            uitem={item}
            uindex={index}
            deleteitem={deleteUser}
            updateitem={updateuser}
            addtofav={addtoFavourite}/>
        }
            />
        </View>
    )
}