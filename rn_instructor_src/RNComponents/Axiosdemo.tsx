import { useState } from "react"
import { View, Text,ActivityIndicator, TouchableOpacity,Button } from "react-native"
import { FlatList } from "react-native"
import { useEffect } from "react"

import axios from "axios"
let Axiosdemo=({navigation})=>{

    const [postlist, setlist] = useState([])
    const [isloading,setloading]=useState(true)
    const [isposting,setposting]=useState(false)
    const [isdisable,setdisable]=useState(false)
    
        /*useEffect(() => {
            axios.get("https://jsonplaceholder.typicode.com/posts").
                then((res) =>setlist(res.data)).
                catch(err => console.log(err)).
                finally(()=>{setloading(false)})
        }, [])*/
        useEffect(()=>{
            getdata()
        }, [])

        let getdata=async ()=>{
            let post_id=1
            let i_d=2
            try{
            let res=await axios.get("https://jsonplaceholder.typicode.com/posts/"+{i_d})
            //await axios.get("https://jsonplaceholder.typicode.com/comments?postid="+postid+"&id="+id)
            await axios.get("https://jsonplaceholder.typicode.com/comments",{params:{
            postId:post_id,
            id:i_d
            }})
            setlist(res.data)
            }
            catch(err){
             console.log(err)
            }
            finally{
                setloading(false)
            }
        }

        let postdata=()=>{
              let course={
                coursename:"REact native",
                coursedate:"17-12-24",
                msg:"REact Native is good for mobile apps!!"
              }
            setdisable(true)
            setposting(true)
            axios.post("https://trainingdata-13117.firebaseio.com/courses.json",course).
            then(res=>{console.log(res.status)
                alert("Dataposted sucessfully!!")
            }).
            catch((err)=>console.log(err)).
            finally(()=>{
                setposting(false)
                setdisable(false)
            })
        }
    
    
    
        return (
            <View>
             <Button title="Goto courseform" onPress={()=>{navigation.navigate('courseform')}}/>
                <TouchableOpacity
                disabled={isdisable}
                style={{
                    flexDirection:"row",
                    padding:10,
                    justifyContent:"center",
                    alignItems:"center",
                    backgroundColor:"cadetblue"}}
                onPress={postdata}
                >
                {isposting&&<ActivityIndicator
                color={"blue"}
                size={"small"}/>}
                    <Text>Post data</Text>
                </TouchableOpacity>



                {
                   isloading&&<ActivityIndicator
                color={"blue"}
                size={"large"}
                />}
                <FlatList
                    data={postlist}
                    renderItem={({ item }) => <View><Text>{item['title']}</Text></View>}
                />
            </View>)

}

export default Axiosdemo