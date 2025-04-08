import { FlatList, View,Text } from "react-native"

export let Rating =(props:{rating:number})=>{

    // displaying the rating incoming prop is number of stars out of 5
    let stars=[]
    for(let i=0;i<props.rating;i++){
        stars.push("⭐")
    }
    // now that you have the stars in an array
    return (
        <FlatList
        data={stars}
        renderItem={({item})=><View><Text>{item}</Text></View>}
        horizontal={true}></FlatList>
    )

}