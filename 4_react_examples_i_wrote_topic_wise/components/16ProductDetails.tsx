import { View,Text } from "react-native"

let Productdetails=({route})=>{
    let item=route.params 
    return (
        <View>
            <Text>{item.name}</Text>
            <Text>{item.price}</Text>
        </View>
    )
}

export default Productdetails