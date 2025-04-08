import { useState } from "react"
import { produclist } from "./products"
import { FlatList, View,Text, TextInput, ActivityIndicator } from "react-native"
import Productitem from "./Productitem"
import { isTemplateExpression } from "typescript"

let Flatlistdemo=({navigation})=>{
const[products,setproducts]=useState(produclist)
const[searchitem,setitem]=useState("hello123")
const[isloading,setloading]=useState(false)
return(
    <View style={{paddingTop:10}}>
      <TextInput 
      style={{height:30,borderColor:"black",borderWidth:1,margin:10}} 
      value={searchitem}
      onChangeText={setitem}
      placeholder="Search"
      />
      {isloading &&
      <ActivityIndicator 
      size={"large"}
      color={"red"}
      />}
      <FlatList
      data={products}
      renderItem={({item})=><Productitem item={item} navigation={navigation}/>}
      keyExtractor={(item,index)=>item.id}
      ItemSeparatorComponent={<View style={{height:20}}></View>}
      ListHeaderComponent={<View><Text>Productlist</Text></View>}
      ListHeaderComponentStyle={{backgroundColor:"green"}}
      ListFooterComponent={<View><Text>Productlist ends</Text></View>}
      />
    </View>
)
}

export default Flatlistdemo