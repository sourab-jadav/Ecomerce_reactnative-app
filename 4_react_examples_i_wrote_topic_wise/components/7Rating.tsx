// import { View,FlatList,Text } from "react-native"
 
// let Rating=(props:{rating:number})=>{
//    let stars=[]
//    for(let i=0;i<props.rating;i++)
//    {
//     stars.push("⭐") //wind+.
//    }
 
//     return(
//        <View>
//         <FlatList
//         data={stars}
//         renderItem={({item})=><View><Text>{item}</Text></View>}
//         horizontal={true}
//         />
//        </View>
//     )
// }
// export default Rating



import { View,FlatList,Text } from "react-native"
 
let Rating=(props:{rating:number})=>{
   let stars=[]
   for(let i=0;i<props.rating;i++)
   {
    stars.push("⭐") //wind+.
   }
 
    return(
       <View>
        <FlatList
        data={stars}
        renderItem={({item})=><View><Text>{item}</Text></View>}
        horizontal={true}
        />
       </View>
    )
}
export default Rating