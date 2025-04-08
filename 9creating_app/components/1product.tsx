// import { FlatList, View,Text, Button } from "react-native";
// import { Product } from "../data/ProductDetails";
// import { StyleSheet } from "react-native";
// import { Rating } from "./5Rating";

// export const PrintProducts=({products}:{products:Product[]})=>{
//     return (
//         <FlatList
//         data={products}
//         renderItem={({item})=><PrintProduct product={item}/>}
//         keyExtractor={(item,index)=>item.name+index}/>
//     )
// }
// export const PrintProduct=({product}:{product:Product})=>{
//     return (
//         <View style={styles.singleitem}>
//             <View style={{width:'45%',height:200,backgroundColor:'blue'}}></View>
//             <View>
//                 <View style={{display:'flex',justifyContent:'space-between'}}>
//                     <Text>{product.name}</Text>
//                     <Text>{product.price}</Text>
//                 </View>
//                 <Rating rating={product.rating}/>
//                 {
//                     !product.instock?<View style={{backgroundColor:'red',padding:20}}><Text style={{color:'white'}}>OUT OFF STOCK</Text></View>
//                     :(
//                             <View style={{display:'flex',justifyContent:'space-between'}}>
//                                 <Button title="Buy Now"></Button>
//                                 <Button title="Add to cart"></Button>
//                             </View>
//                 )
//                 }
//             </View>
//         </View>
//     )
// }

// /**
//  * product details we have are 
//  * <image>
//  * name
//  * rating
//  * if instock is false then display out of stock
//  * category books
//  */
// const styles=StyleSheet.create({
//     singleitem:{
//         padding:20,
//         display:'flex',
//         flexDirection:'column',
//         gap:20
//     }
// })



import { FlatList, View,Text, Button, ScrollView, Touchable, TouchableOpacity } from "react-native";
import { Product } from "../data/ProductDetails";
import { StyleSheet } from "react-native";
import { Rating } from "./5Rating";

export const PrintProducts=({products}:{products:Product[]})=>{
    return (
        <View style={{backgroundColor:'#f9f9f9',height:'100%'}}>

            <FlatList
                data={products}
                numColumns={2}
                renderItem={({ item }) => <PrintProduct product={item} pindex={item.id} />}
                keyExtractor={(item, index) => item.name + index}
                />
</View>
    )
}
import { cartlist } from "../data/ProductDetails";
import { useState } from "react";
import { Image } from "react-native";
export const PrintProduct=(props:{product:Product,pindex:number})=>{
        let {product,pindex}=props;
    function handleAddToCart(pindex:number){
        console.log('in the add to cart function');
        var result=cartlist.find((item)=>item.id==pindex)
        if (result==undefined) {
            cartlist.push(product)
            
        }else{
            alert('item already in the cart')
        }
    }
    console.log('print products is called with pindex',pindex);
    
    return (
        <View style={styles.singleitem}>
            <View style={{display:'flex',alignItems:'center',justifyContent:'center',padding:20}}>
            <Image
            source={product.imageurl}
            style={{width:100,height:100,resizeMode:'contain'}}/>
            </View>
            
            <View>
                <View style={{padding:10}}>
                    <Text>{product.name}</Text>
                    <View style={{flexDirection:'row'}} >
                        <View><Text style={{width:80}}>Rs.{product.price}</Text></View>
                        <View>
                            <Rating rating={product.rating} />
                        </View>
                    </View>
                </View>
                {
                    !product.instock?<View style={{backgroundColor:'red',padding:5,width:170,marginLeft:8}}><Text style={{color:'white',fontSize:10,fontWeight:'bold',textAlign:'center'}}>OUT OFF STOCK</Text></View>
                    :(
                            <View  style={{display:'flex',flexDirection:'row',gap:20,justifyContent:'center',alignItems:'center',padding:8}}>
                                    <TouchableOpacity
                                    style={{backgroundColor:'#1c7ed6',borderRadius:5,paddingLeft:3,paddingRight:3,paddingTop:8,paddingBottom:8}}
                                    ><Text style={{textAlign:'center',fontSize:15,fontFamily:'sans-serif',fontWeight:'400',paddingLeft:8,paddingRight:8}}>Buy</Text></TouchableOpacity>
                                    <TouchableOpacity
                                    onPress={()=>handleAddToCart(pindex)}
                                    style={{backgroundColor:'#1c7ed6',borderRadius:5,paddingLeft:8,paddingRight:8,paddingTop:8,paddingBottom:8}}
                                    ><Text style={{textAlign:'center',fontSize:15,fontWeight:'400'}}>Add To Cart</Text></TouchableOpacity>
                            </View>
                )
                }
            </View>
        </View>
    )
}

/**
 * product details we have are 
 * <image>
 * name
 * rating
 * if instock is false then display out of stock
 * category books
 */
export const styles=StyleSheet.create({
    singleitem:{
        // padding:20,
        backgroundColor:'white',
        boxShadow:'rgba(0, 0, 0, 0.72) -1px 3px 9px -2px',
        borderRadius:5,
        width:185,
        margin:10
    }
})