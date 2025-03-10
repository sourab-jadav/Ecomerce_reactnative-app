import { Alert, Button, Pressable, StyleSheet, Switch, Text, TouchableHighlight, TouchableOpacity, View } from "react-native"
import { Product } from "./products"
import Rating from "./Rating"
import { useState } from "react"

let Productitem = ({item,navigation}) => {
    //let { item } = props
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
                    ()=>navigation.navigate("productdetails",{name:item.name})}/>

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