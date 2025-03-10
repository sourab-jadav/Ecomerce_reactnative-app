//working on the fetch axios 
//using json placeholder ,useEffect,promises,async await
//
//get the data 
//working on the input //working on full duplex  binding
//search through the list of item //use filter based on the .contains condition
//also try using activity indicator
//
//

// import { useEffect, useState } from "react"
// import axios from "axios";
// import { FlatList, View,Text } from "react-native";

// //work with flatlist,sectionlist all the attributes of it

// export const Fetch_axios_demo=()=>{
//     const [posts,setposts]=useState([]);
//     useEffect(()=>{
//         fetchData();
//     },[])
//     const fetchData=async()=>{
//         let res=await axios.get('https://jsonplaceholder.typicode.com/posts')
//         setposts(res.data);
//     }
//     return (
//         <View style={{flex:1}}>
//             <Text>inside the fetch axios</Text>
//         <FlatList
//         data={posts}
//         renderItem={({item,index})=><View style={{flexDirection:'row',justifyContent:'space-between'}}>
//             <Text>{index+1}</Text>
//             <Text>{item['title']}</Text>
//         </View>}/>
// </View>
//     )
// }




import { useEffect, useState } from "react"
import axios from "axios";
import { FlatList, View,Text, TextInput, TouchableOpacity } from "react-native";

//work with flatlist,sectionlist all the attributes of it

//taking the input from the TextInput

// export const Fetch_axios_demo=()=>{
//     const [posts,setposts]=useState([]);
//     const [inputval,setinputval]=useState('');
//     useEffect(()=>{
//         fetchData();
//     },[])
//     let res;
//     const fetchData=async()=>{
//         res=await axios.get('https://jsonplaceholder.typicode.com/posts')
//         setposts(res.data);
//     }
//     const handleSearch=()=>{
//         if(inputval){
//             let result=posts.filter((item)=>item.title.includes(inputval))
//             setposts(result);
//         }else{
//             if (res!=undefined) {
//                 setposts(res);
//             }
//         }
//     }
//     return (
//         <View style={{flex:1}}>
//             <TextInput placeholder="enter the keyword" value={inputval} onChangeText={setinputval}/>
//             <TouchableOpacity onPress={handleSearch}><Text>Submit</Text></TouchableOpacity>
//             <Text>Input value is :{inputval}</Text>
//             <Text>inside the fetch axios</Text>
//         <FlatList
//         data={posts}
//         renderItem={({item,index})=><View style={{flexDirection:'row',justifyContent:'space-between'}}>
//             <Text>{index+1}</Text>
//             <Text>{item.title}</Text>
//             {/* <Text>{item['title']}</Text> */}
//         </View>}/>
// </View>
//     )
// }



export const Fetch_axios_demo=()=>{
    const [posts,setposts]=useState([]);
    const [inputval,setinputval]=useState('');
    useEffect(()=>{
        fetchData();
    },[])
    let res;
    const fetchData=async()=>{
        try{
            res = await axios.get(`https://jsonplaceholder.typicode.com/posts`)
            setposts(res.data); //for post you have res.status
        }catch(error){
            console.log(error);
        }finally{
            console.log('finally block got executed')
        }
    }
    const handleSearch=()=>{
        if(inputval){
            let result=posts.filter((item)=>item.title.includes(inputval))
            setposts(result);
        }else{
            if (res!=undefined) {
                setposts(res);
            }
        }
    }
    return (
        <View style={{flex:1}}>
            <TextInput placeholder="enter the keyword" value={inputval} onChangeText={setinputval}/>
            <TouchableOpacity onPress={handleSearch}><Text>Submit</Text></TouchableOpacity>
            <Text>Input value is :{inputval}</Text>
            <Text>inside the fetch axios</Text>
        <FlatList
        data={posts}
        renderItem={({item,index})=><View style={{flexDirection:'row',justifyContent:'space-between'}}>
            <Text>{index+1}</Text>
            <Text>{item.title}</Text>
            {/* <Text>{item['title']}</Text> */}
        </View>}/>
</View>
    )
}

//passing the query parameters to the axios
//https://jsonplaceholder.typicode.com/posts?userId=45 

//fetch().then(()=>{}).catch((err)=>).finally(()=>{})