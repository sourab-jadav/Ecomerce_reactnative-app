import { ScrollView, Text,View } from "react-native";
import { Display } from "./temp/data";
import { StatusBar } from "expo-status-bar";
import { SafeAreaView } from "react-native-safe-area-context";
import { Image } from "react-native";

export let Home=()=>{
    return (
        <SafeAreaView>
            <ScrollView>
            <View style={{backgroundColor:'white'}}>
                <Image 
                source={require('../assets/images/myShoppy-logo.png')}
                style={{alignSelf:'center',resizeMode:'contain',width:150,height:100}}
                />
            </View>
            <View>
                <Image 
                source={require('../assets/images/hero-image.png')}
                style={{alignSelf:'center',resizeMode:'contain',marginTop:30,width:500}}
                />
            </View>
            <View style={{backgroundColor:'lightblue'}}>
                <Text style={{fontSize:45,fontWeight:800,paddingTop:5,paddingLeft:5,paddingBottom:15,color:'#0e4900'}}>Shopping And Department Store.</Text>
                <Text style={{fontSize:16,paddingLeft:10,paddingBottom:5}}>Shopping is a bit of a relaxing hobby for me, which is sometimes troubling for the bank balance.</Text>
            </View>
            </ScrollView>
        </SafeAreaView>
    )
}