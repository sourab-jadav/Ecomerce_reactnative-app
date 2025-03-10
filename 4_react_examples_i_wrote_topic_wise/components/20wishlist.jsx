import { View,Text,FlatList } from "react-native";
import { Favouritelist } from "./19FavouriteList";
import {Font} from 'expo-font'
import React, { useState } from "react";
import { useFocusEffect } from "@react-navigation/native";

/**
 * 
 * 
 */

let Wishlist=()=>{
    const[Wishlist,setlist]=useState(Favouritelist)

    useFocusEffect(
        React.useCallback(()=>{
            setlist([...Favouritelist])
            return ()=>{
                alert('screen was unfocused')
            }
        },[])
    )
    return (
        <View>
            <FlatList
            data={Favouritelist}
            renderItem={({item})=><View><Text>{item["uname"]}</Text></View>}
            keyExtractor={(item,index)=>item+"-"+index}
            />
        </View>
    )
}

export default Wishlist