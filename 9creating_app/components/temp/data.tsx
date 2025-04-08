import { FlatList, View,Text, Button } from "react-native";
import { cartlist } from "../../data/ProductDetails";
import { useState } from "react";

/**
 * adding a remove feature on the cartlist items 
 */

export const Display=()=>{
    const [list, setlist] = useState(cartlist)
    function handleRemove(id) {
        const updated = list.filter((item) => item.id !== id)
        setlist(updated)
    }
    /**
     * in flatlist 
     * it is mandatory to distructure the passed object  in renderItem 
     * in key extractor distructuring must not be done
     */
    console.log(cartlist)
    return (
        <View>
            <Text>hellow</Text>
            <FlatList
            data={list}
            renderItem={({item,index})=><PrintX uitem={item} handleRemove={handleRemove} />}
            />
</View>
    )
}



export const PrintX=({uitem,handleRemove})=>{

    return (
        <View>
            <Text>{uitem.name}</Text>
            <Text>{uitem.price}</Text>
            <Text>{uitem.category}</Text>
            <Button onPress={()=>handleRemove(uitem.id)} title="Remove"/>
        </View>
    )
}