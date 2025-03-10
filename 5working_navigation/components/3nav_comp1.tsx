import { Button, Text, View } from "react-native"
import { createNativeStackNavigator } from "@react-navigation/native-stack"
import { Comp2 } from "./4nav_comp2"
const Stack=createNativeStackNavigator();
export const Comp1=({navigation})=>{
    console.log('inside the comp1')
    return (
        <View>
            <Button onPress={()=>navigation.navigate("stk")} title="lkjds"/>
        </View>
    )
}

