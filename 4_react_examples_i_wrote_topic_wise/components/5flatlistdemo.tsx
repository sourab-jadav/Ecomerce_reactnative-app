import { useState } from "react"
import { produclist } from "./4product"
import { FlatList, View,Text, TextInput, ActivityIndicator } from "react-native"
import { isTemplateExpression } from "typescript"
import Productitem from "./6Productitem"
// let Flatlistdemo=()=>{
// const[products,setproducts]=useState(produclist)
// return(
//     <View>
//       <FlatList
//       data={products}
//       renderItem={({item})=><View><Text>{item.name}</Text></View>}
//       keyExtractor={(item,index)=>item.id}
//       />
//     </View>
// )
// }

// export default Flatlistdemo



// let Flatlistdemo=()=>{
// const[products,setproducts]=useState(produclist)
// const [searchitem,setitem]=useState();
// const [isloading,setloading]=useState(true);
// return(
//     <View>
//       <TextInput
//       style={{height:30,borderColor:"black",borderWidth:1}}
//       value={searchitem}//one way data binding is achieved with value
//       onChangeText={setitem}
//       placeholder="search"
//       />
//       {
//         isloading &&
//       <ActivityIndicator
//       size={"large"}
//       color={"red"}
//       />
//       }
//       <FlatList
//       data={products}
//       renderItem={({item})=><Productitem item={item}/>}
//       keyExtractor={(item,index)=>item.id}
//       ItemSeparatorComponent={<View style={{height:5,backgroundColor:"blue"}}></View>}
//       ListHeaderComponent={<View><Text>Productlist</Text></View>}
//       ListHeaderComponentStyle={{backgroundColor:"green"}}
//       ListFooterComponent={<View><Text>Productlist ends</Text></View>}
//       />
//     </View>
// )
// }

// export default Flatlistdemo



let Flatlistdemo=({navigation})=>{
const[products,setproducts]=useState(produclist)
const[searchitem,setitem]=useState("hello123")
const[isloading,setloading]=useState(false)
let searchProduct=()=>{
  if(searchitem){
    let newlist = products.filter((item) => item.name.includes(searchitem))
    setproducts(newlist)
  }else{
    setproducts(produclist);
  }
}
return(
    <View style={{paddingTop:30}}>
      <TextInput 
      style={{height:30,borderColor:"black",borderWidth:1,margin:10,padding:5}} 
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
      ItemSeparatorComponent={<View style={{height:5,backgroundColor:"blue"}}></View>}
      ListHeaderComponent={<View><Text>Productlist</Text></View>}
      ListHeaderComponentStyle={{backgroundColor:"green"}}
      ListFooterComponent={<View><Text>Productlist ends</Text></View>}
      />
    </View>
)
}

export default Flatlistdemo


//api.itbook.store/1.0/search/mongodb

//https://api.itbook.store/1.0/search/java
