import { useState } from "react"
import axios from "axios"
import { View,TextInput,Text,Button } from "react-native"

let Courseform=()=>{
const[coursename,setname]=useState("")
const[comments,setcomments]=useState("")



let postdata=()=>{
    let course={
        Coursename:coursename,
        Coursecomments:comments}
    axios.post("https://trainingdata-13117.firebaseio.com/courses.json",course).
    then(res=>{
        if(res.status==200)
        {alert("dataposted Sucessfully!!")
            setname("")
            setcomments("")
        }
    }).catch(err=>{console.log(err)})
}
    return(
        <View>
            <TextInput placeholder="Course Name" onChangeText={setname} value={coursename}/>
            <TextInput placeholder="Comments" onChangeText={setcomments} value={comments}/>
            <Button title="Post comment" onPress={postdata}/>
        </View>
    )
}

export default Courseform