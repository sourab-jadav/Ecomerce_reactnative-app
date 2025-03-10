import { View,Text,Button,Image, ScrollView } from "react-native"
import { StyleSheet } from "react-native"
import { SafeAreaView } from "react-native"
import { Platform } from "react-native"
import { StatusBar } from "react-native"


let Layoutdemo=()=>{
    return(
        <ScrollView style={styles.container}>
            <View style={styles.child2}><Text>View2</Text></View>
            <View style={styles.child3}><Text>View3</Text></View>
            <View style={styles.child4}><Text>View4</Text></View>
        </ScrollView>
    )
}

let styles=StyleSheet.create({
    container:{
        flex:1,
        backgroundColor:"cadetblue",
        paddingTop:Platform.OS==='android'?StatusBar.currentHeight:0
    },
    child2:{
        flex:1,
        color:"red",
        backgroundColor:"slateblue"
    },
    child3:{
        flex:2,
        backgroundColor:"powderblue"
    },
    child4:{
        flex:3,
        backgroundColor:"grey"
    },
    txt:{
        color:"aqua",
        fontWeight:"bold"
    }
})

export default Layoutdemo