import { useState } from "react";
import { View,TextInput,Text,Button } from "react-native";

import axios from "axios";


export let Courseform=()=>{
    const [coursename,setname]=useState("")
    const [comments,setcomments]=useState("")

    // let handleCourse=(e)=>{
    //     console.log(e.nativeEvent.text);
    // }

    let postdata=()=>{
        let course={Coursename:coursename,
            Coursecomments:comments
        }
        axios.post("https://trainingdata-13117.firebaseio.com/courses.json",course)
        .then(res=>{
            if(res.status==200){
                alert("data posted successfully")
                setname("")
                setcomments("")
            }
        }).catch(err=>console.log(err))
    }
    return (
        <View>
            <TextInput placeholder="Course Name" onChangeText={setname} value={coursename}></TextInput>
            <TextInput placeholder="Comments" onChangeText={setcomments} value={comments}/>
            <Button title="Post comments" onPress={postdata}/>
        </View>
    )
}