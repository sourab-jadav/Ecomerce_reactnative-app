import { View,Text } from "react-native"
let Productdetails=({route})=>{
let item=route.params//{name:item.name}
return(
    <View>
        <Text>{item.name}</Text>
    </View>
)
}

export default Productdetails