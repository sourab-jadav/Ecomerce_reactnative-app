import { View,Text } from "react-native"
import { Platform } from "react-native"
import { StyleSheet } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { StatusBar } from "expo-status-bar"
import { Pressable } from "react-native"
import { NavigationContainer } from "@react-navigation/native"
import { createNativeStackNavigator } from "@react-navigation/native-stack"
import { sectionproducts } from "../data/ProductDetails"
import { Image } from "react-native"



export let Categoriestack=({navigation})=>{
    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.grid}>
                <Pressable
                    onPress={() => navigation.navigate("Categories/Headphones")} style={styles.child1}>
                    <Text style={styles.textStyle} >Headphones</Text>
                </Pressable>
                <Pressable
                    onPress={() => navigation.navigate("Categories/Furniture")} style={styles.child2}>
                    <Text style={styles.textStyle}>Furniture</Text>
                </Pressable>
                <Pressable
                onPress={()=>navigation.navigate("Categories/Books")} style={styles.chile3}>
                <Text style={styles.textStyle}>Books</Text>
                </Pressable>
            </View>
        </SafeAreaView>
    )
}

let Stack=createNativeStackNavigator()
import { PrintProducts } from "./1product"
export let Categories=()=>{
    return (
            <Stack.Navigator>
                <Stack.Screen name={"Categories"} component={Categoriestack}/>
                <Stack.Screen name={"Categories/Headphones"} component={()=><PrintProducts products={sectionproducts.headphones}/>}/>
                <Stack.Screen name={"Categories/Furniture"} component={()=><PrintProducts products={sectionproducts.furniture}/>}/>
                <Stack.Screen name={"Categories/Books"} component={()=><PrintProducts products={sectionproducts.books}/>}/>
            </Stack.Navigator>
    )
}


let styles=StyleSheet.create({
    container:{
        paddingTop:Platform.OS==='android'?StatusBar.currentHeight:0,
        display:'flex',
        flexDirection:'column',
        gap:20,
        marginTop:15,
        marginBottom:0, 
        marginLeft:20,
        marginRight:'auto'
    },
    grid:{
        display:'flex',
        height:100,
        flexDirection:'row',
        gap:10,
        flexWrap:'wrap',
        flex:1
    },
    child1:{
        flexBasis:'45%',
        height:100,
        backgroundColor:'green',
        borderRadius:7,
        padding:10
    },
    child2:{
        flexBasis:'45%',
        height:100,
        backgroundColor:'grey',
        borderRadius:7,
        padding:10
    },
    chile3:{
        flexBasis:'45%',
        height:100,
        backgroundColor:'purple',
        borderRadius:7,
        padding:10
    },
    textStyle:{
        color:'white',
        fontSize:20,
        fontWeight:'bold',
    },

})