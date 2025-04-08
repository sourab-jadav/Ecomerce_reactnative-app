import { useState } from "react"
import { View, Text } from "react-native"
import { FlatList } from "react-native"
import { useEffect } from "react"

let Postlist = () => {
    const [postlist, setlist] = useState([])

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/posts").
            then((res) => res.json()).
            then((jsondata) => setlist(jsondata)).
            catch(err => console.log(err))
    }, [])



    return (
        <View>
            <FlatList
                data={postlist}
                renderItem={({ item }) => <View><Text>{item['title']}</Text></View>}
            />
        </View>)

}

export default Postlist
//Poslist()=>postlist[]=usestate()=>fetch()=>render postlsit[]
//                                   =>setlist(jsondata)
//Postlist()=>postlist[data]=>fetch()=>render postlist[data]
//                             =>=>setlist(jsondata)
//Postlist()=>postlist[data]=>fetch()=>render postlist[data]
//                             =>=>setlist(jsondata)
//Postlist()=>postlist[data]=>fetch()=>render postlist[data]
//                             =>=>setlist(jsondata)

//Poslist()=>postlist[]=usestate()=>render postlsit[]
//useEffect()=>fetch()
//             =>setlist(data)
//Postlist()=>render postlist[data]