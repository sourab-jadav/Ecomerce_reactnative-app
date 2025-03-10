// import { Product } from "./4product"
// import { Button, Text,View } from "react-native"
// import { StyleSheet } from "react-native"
// // export let Productitem=(props:{item:Product})=>{
// //     return (
// //         <View>
// //             <Text>{props.item.name}</Text>
// //             <Text>{props.item.price}</Text>
// //             <Text>{props.item.rating}</Text>
// //             <Button title="Buy now"/>
// //         </View>
// //     )

// // }


// export let Productitem=(props:{item:Product})=>{
//     let {item}=props
//     return (
//         <View style={[styles.container,{backgroundColor:item.instock?"cadetblue":"grey"}]}>
//             <Text>{item.name}</Text>
//             <Text>{item.price}</Text>
//             <Text>{item.rating}</Text>
//             {item.instock?<Button title="Buy now"/>:<Text>Outoff stock!!</Text>}
//         </View>
//     )
// }
// /**let's give some styles */

// let styles=StyleSheet.create({
//     container:{
//         width:400,
//         backgroundColor:"cadetblue",
//         borderColor:"black",
//         borderWidth:2,
//         borderRadius:5,
//         margin:5
//     }

// })



// import { Button, StyleSheet, Text, View } from "react-native"
// import { Product } from "./4product"

// // let Productitem=(props:{item:Product})=>{
// //     let {item}=props
// // return(
// //     <View style={[
// //         styles.container,
// //         {backgroundColor:item.instock?"cadetblue":"grey"}
// //     ]}>
// //         <Text style={styles.title}>{item.name}</Text>
// //         <Text>{item.price}</Text>
// //         <Text>{item.rating}</Text>
// //         {item.instock?<Button title="Buy now"/>:<Text>Outoff stock!!</Text>}
// //     </View>
// // )
// // }

// // let styles=StyleSheet.create({
// //     container:{
// //      width:400,
// //      borderColor:"black",
// //      borderWidth:2,
// //      borderRadius:5,
// //      padding:10
// //     },
// //     title:{
// //         fontWeight:"bold",
// //         fontSize:20
// //     }
// // })

// // export default Productitem

// import Rating from "./7Rating"
 
// let Productitem=(props:{item:Product})=>{
//     let {item}=props
// return(
//     <View style={[
//         styles.container,
//         {backgroundColor:item.instock?"cadetblue":"grey"}
//     ]}>
//         <Text style={styles.title}>{item.name}</Text>
//         <Text>{item.price}</Text>
//          <Rating rating={item.rating}/>
//         {item.instock?<Button title="Buy now"/>:<Text>Outoff stock!!</Text>}
//     </View>
// )
// }
 
// let styles=StyleSheet.create({
//     container:{
//      width:400,
//      borderColor:"black",
//      borderWidth:2,
//      borderRadius:5,
//      padding:10
//     },
//     title:{
//         fontWeight:"bold",
//         fontSize:20
//     }
// })
 
// export default Productitem

/**
 * adding the rating to the product item
 */

// import { Button, StyleSheet, Text, View } from "react-native"
// import { Product } from "./4product"
// import Rating from "./7Rating"
 
// let Productitem=(props:{item:Product})=>{
//     let {item}=props
// return(
//     <View style={[
//         styles.container,
//         {backgroundColor:item.instock?"cadetblue":"grey"}
//     ]}>
//         <Text style={styles.title}>{item.name}</Text>
//         <Text>{item.price}</Text>
//          <Rating rating={item.rating}/>
//         {item.instock?<Button title="Buy now"/>:<Text>Outoff stock!!</Text>}
//     </View>
// )
// }
 
// let styles=StyleSheet.create({
//     container:{
//      width:400,
//      borderColor:"black",
//      borderWidth:2,
//      borderRadius:5,
//      padding:10
//     },
//     title:{
//         fontWeight:"bold",
//         fontSize:20
//     }
// })
 
// export default Productitem


/**
 * touchable opacity
 */
// import { Button, Pressable, StyleSheet, Switch, Text, TouchableHighlight, TouchableOpacity, View } from "react-native"
// import { Alert } from "react-native"
// import { Product } from "./4product"
// import Rating from "./7Rating"
 
// let Productitem=(props:{item:Product})=>{
//     let {item}=props
// return(
//     <View style={[
//         styles.container,
//         {backgroundColor:item.instock?"cadetblue":"grey"}
//     ]}>
//         <Text style={styles.title}>{item.name}</Text>
//         <Text>{item.price}</Text>
//          <Rating rating={item.rating}/>
//         {item.instock?
//         <TouchableOpacity
//         activeOpacity={0.2}
//         style={styles.btn}
//         >
//             <Text>Buy now</Text>
//         </TouchableOpacity>
       
//         :<Text>Outoff stock!!</Text>}
       
//         <TouchableHighlight
//          underlayColor={"blue"}
//          activeOpacity={0.5}
//          style={styles.btn}
//         >
//             <Text>Add to cart</Text>
//         </TouchableHighlight>
//         <Pressable style={styles.btn}
//         onPress={()=>Alert.alert("button pressed")}
//         onLongPress={()=>console.log("long pressed")
//         }><Text>Press</Text></Pressable>
        
//         <Switch
//         trackColor={{true:"aqua",false:"grey"}}
//         thumbColor={isenable?"green":"slategrey"}
//         value={true}
//         onValueChange={()=>{alert("order placed")}}
//         />
//     </View>
// )
// }
 
// let styles=StyleSheet.create({
//     container:{
//      width:400,
//      borderColor:"black",
//      borderWidth:2,
//      borderRadius:5,
//      padding:10
//     },
//     title:{
//         fontWeight:"bold",
//         fontSize:20
//     },
 
//     btn:{
//         width:100,
//         backgroundColor:"gold",
//         padding:5
//     }
 
   
// })
 
// export default Productitem



// import { Alert,Button, Pressable, StyleSheet, Switch, Text, TouchableHighlight, TouchableOpacity, View } from "react-native"
// import { Product } from "./4product"
// import Rating from "./7Rating"
// import { useState } from "react"
 
// let Productitem=(props:{item:Product})=>{
//     let {item}=props
//     const[isenable,setenable]=useState(false)
// return(
//     <View style={[
//         styles.container,
//         {backgroundColor:item.instock?"cadetblue":"grey"}
//     ]}>
//         <Text style={styles.title}>{item.name}</Text>
//         <Text>{item.price}</Text>
//          <Rating rating={item.rating}/>
//         {item.instock?
//         <TouchableOpacity
//         activeOpacity={0.2}
//         style={styles.btn}
//         onPress={()=>{alert("order placed")}}
//         >
//             <Text>Buy now</Text>
//         </TouchableOpacity>
       
//         :<Text>Outoff stock!!</Text>}
       
//         <TouchableHighlight
//          underlayColor="blue"
//          activeOpacity={1}
//          style={styles.btn}
//         >
//             <Text>Add to cart</Text>
//         </TouchableHighlight>
 
//         <Pressable style={styles.btn}
//         onPress={()=>Alert.alert("button pressed")}
//         onLongPress={()=>console.log("Long pressed")}>
//             <Text>Delete</Text>
//         </Pressable>
 
//         <Switch
//         trackColor={{true:"aqua",false:"grey"}}
//         thumbColor={isenable?"green":"slategrey"}
//         value={isenable}
//         onValueChange={()=>{setenable(!isenable)}}
//         />
//     </View>
// )
// }
 
// let styles=StyleSheet.create({
//     container:{
//      width:300,
//      borderColor:"black",
//      borderWidth:2,
//      borderRadius:5,
//      padding:10
//     },
//     title:{
//         fontWeight:"bold",
//         fontSize:20
//     },
 
//     btn:{
//         width:100,
//         backgroundColor:"gold",
//         padding:5
//     }
 
   
// })
 
// export default Productitem


/**
 * difference between flatlist and scrollview
 * flatlist will load the elements lazyly
 * scrollview will load the all the eleemnts at a time 
 */



/**
 * working with border radius box shadow etc
 */

import { Alert, Button, Pressable, StyleSheet, Switch, Text, TouchableHighlight, TouchableOpacity, View } from "react-native"
import { Product } from "./4product"
import Rating from "./7Rating"
import { useState } from "react"
 
let Productitem = ({ item,navigation }) => {
    // let { item } = props
    const [isenable, setenable] = useState(false)
    return (
        <View style={[
            styles.container,
            { backgroundColor: item.instock ? "cadetblue" : "grey" }
        ]}>
            <Text style={styles.title}>{item.name}</Text>
            <Text style={styles.price}>{item.price}</Text>
            <Rating rating={item.rating} />
            <View style={{flex:1,flexDirection:"row",justifyContent:"space-between"}}>
                {item.instock ?
                    <TouchableOpacity
                        activeOpacity={0.2}
                        style={styles.btn}
                        onPress={() => { alert("order placed") }}
                    >
                        <Text>Buy now</Text>
                    </TouchableOpacity>
 
                    : <Text>Outoff stock!!</Text>}
 
                <TouchableHighlight
                    underlayColor="blue"
                    activeOpacity={1}
                    style={styles.btn}
                >
                    <Text>Add to cart</Text>
                </TouchableHighlight>
 
                <Pressable style={styles.btn}
                    onPress={() => Alert.alert("button pressed")}
                    onLongPress={() => console.log("Long pressed")}>
                    <Text>Delete</Text>
                </Pressable>
                <Button title="Goto Details" onPress={
                    ()=>navigation.navigate("productdetails",{name:item.name,price:item.price})}/>
            </View>

 
            <Switch
                trackColor={{ true: "aqua", false: "grey" }}
                thumbColor={isenable ? "green" : "slategrey"}
                value={isenable}
                onValueChange={() => { setenable(!isenable) }}
            />
        </View>
    )
}
 
let styles = StyleSheet.create({
    container: {
        borderColor: "black",
        borderWidth: 2,
        borderRadius: 5,
        padding: 10,
        shadowColor:"black",
        shadowOffset:{width:0,height:5},
        shadowOpacity:0.5,
        shadowRadius:3,
        elevation:5
       
    },
    title: {
     
        fontWeight: "bold",
        fontSize: 20
    },
 
    btn: {
        width: 80,
        backgroundColor: "gold",
        padding: 5,
     
    },
    price:{
     
    }
 
 
})
 
export default Productitem