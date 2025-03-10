import { View,Text,Button,Image, ScrollView } from "react-native"
import { StyleSheet } from "react-native"
import { SafeAreaView } from "react-native"
import { Platform } from "react-native"
import { StatusBar } from "react-native"


let Viewsdemo=({navigation})=>{

    return(
        <ScrollView style={styles.container}>
            <Button title="Goto Products" onPress={()=>{navigation.navigate('productlist')}}/>
            <View style={styles.child1}>
                <Text style={styles.txt}>
                    Welcome to {'\n'}
                    <Text 
                    style={{color:"red"}}
                    >Text Demo</Text>
                </Text>
            </View>
            <Image 
            source={require("../assets/splash-icon.png")}
            style={{height:50,width:200,resizeMode:"stretch"}}
            />
             <Image 
            source={{uri:"https://cdn.freebiesupply.com/logos/large/2x/react-1-logo-png-transparent.png"}}
            style={{height:100,width:100,resizeMode:"stretch"}}
            />
            <View style={styles.child2}>
                <Button 
                title="Click" 
                color={'green'} 
                disabled={false}
                onPress={()=>{alert("Button clicked")}}/>
            </View>
            <ScrollView horizontal={true}>
            <View style={styles.child3}></View>
            <View style={styles.child1}></View>
            <View style={styles.child2}></View>
            <View style={styles.child3}></View>
            </ScrollView>
        </ScrollView>
    )
}

let styles=StyleSheet.create({
    container:{
        flex:1,
        backgroundColor:"cadetblue",
        paddingTop:Platform.OS==='android'?StatusBar.currentHeight:0
    },
    child1:{
        height:100,
        width:300,
        color:"red",
        marginBottom:20,
        backgroundColor:"slateblue"
    },
    child2:{
        height:100,
        width:100,
        marginBottom:20,
        backgroundColor:"powderblue"
    },
    child3:{
        height:100,
        width:100,
        marginBottom:20,
        backgroundColor:"grey"
    },
    txt:{
        color:"aqua",
        fontWeight:"bold"
    }
})

export default Viewsdemo