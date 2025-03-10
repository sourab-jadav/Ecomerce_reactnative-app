import { Audio } from "expo-av";
import { useEffect } from "react";
import { View,Text } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import React from "react";
/**
 * 
 * whenever you are loading the tab for the first time the 
 * component is getting rendered and 
 * 
 * to do the auto render when doing the tab navigation react provides us 
 * with a react hook called useFocusEffect
 */

let AudioComp=()=>{
    console.log("audo rendering..");
    useFocusEffect(()=>{
        async function playsound(){
            const {sound}=await Audio.Sound.createAsync(require("../assets/sample.mp3"))
            sound.playAsync()
        }
        playsound()

    })
    
    useEffect(()=>{
    },[])
return (
    <View>
        <Text>Playing Audio</Text>
    </View>
)
}