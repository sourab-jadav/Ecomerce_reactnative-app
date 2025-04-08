import { Alert, Button, ScrollView, Text,TouchableOpacity,View } from "react-native";
import { cartlist } from "../data/ProductDetails";
import { useEffect, useState } from "react";
import { useFocusEffect } from "@react-navigation/native";
import { FlatList } from "react-native";
import React from "react";
import { PrintProduct } from "./1product";
import { SafeAreaView } from "react-native-safe-area-context";
import { Image } from "react-native";

// export let Cart=()=>{
//     const [cartitem,setcartitem]=useState(cartlist)
//     useFocusEffect(
//         React.useCallback(()=>{
//             setcartitem([...cartlist])
//             return ()=>{
//             }
//         },[])
//     )
//     function handleRemove(prodid){
//         let updated =cartitem.filter((item)=>item.id!==prodid)
//         setcartitem(updated)
        
//     }

//     return (
//         <ScrollView>
//             <View>
//                 <Text style={{textAlign:'center',fontSize:15,fontWeight:'bold'}}>Cart Items</Text>
//                 <FlatList
//                     data={cartitem}
//                     renderItem={({ item,index  }) => <PrintCart product={item}  handleremove={handleRemove} setcartitem={setcartitem}   uindex={index} uqnt={item.qnt}/>}
//                 />
//             </View>
//         </ScrollView>
//     )
// }

// import { Button } from "react-native";
// import { Rating } from "./5Rating";
// import { StyleSheet } from "react-native";

// const PrintCart=({product,handleremove,uindex,uqnt,setcartitem})=>{


//     if(product==undefined){
//         console.log(product)
//         return (
//             <View><Text>the product is undefined</Text></View>
//         )
//     }
//     const [qnt,setqnt]=useState(uqnt);

//     useEffect(()=>{
//         var prod=product;
//         prod.price=product.oprice*qnt;
//         const updatedarray=cartlist.map((item,index)=>{
//             if(index==uindex){
//                 item.qnt=qnt;
//                 item.price=item.oprice*qnt;
//                 return item;
//             }
//         })
//         setcartitem(updatedarray)
//     },[qnt])

//     function handlePlus(){
//         setqnt(qnt+1);
//     }
//     function handleminus(){
//         if(qnt>1){
//             setqnt(qnt-1)
//         }
//     }
//     return (
//     <View style={styles.container}>

//          <View style={styles.container}>
//              <View style={{ width: '45%', height: 150, backgroundColor: 'blue', display: 'block' }}></View>
//              <View style={{ display: 'flex', alignItems: 'flex-start' }}>
//                  <Text>{product.name}</Text>
//                  <Text>Rs.{product.price}</Text>
//              </View>
//              <View>
//                  <Button title="+" onPress={()=>handlePlus} />
//                  <View><Text>{qnt}</Text></View>
//                  <Button title="-" onPress={()=>handleminus} />
//              </View>
//              <Rating rating={product.rating} />
//              <Button title="Remove" onPress={()=>handleremove(product.id)}/>
//          </View>
//             {/* <View style={{width:'45%',height:150,backgroundColor:'blue',display:'block'}}></View>
//             <View style={{width:100}}></View> */}
//         </View>
//     )
// }

// const styles=StyleSheet.create({
//     container:{
//         display:'flex',
//         flexDirection:'row',
//         alignItems:'center',
//         justifyContent:'space-between',
//         padding:15,
//         marginBottom:10
//     }
// })



export const Cart=()=>{
    const [cartitems,setitems]=useState(cartlist)
    useFocusEffect(
        React.useCallback(()=>{
            setitems([...cartlist])
        },[]))
    function handleRemove(uindex){
        const updated=cartitems.filter((item,index)=>{
            return index!==uindex
        })
        cartlist.splice(uindex,1)
        setitems(updated)
    }
    function handlepositive(uindex){
        const updated=cartitems.map((item,index)=>{
            if(index==uindex){
                item.qnt=item.qnt+1;
                item.price=item.oprice*item.qnt;
                cartlist[index].qnt=item.qnt;
                cartlist[index].price=item.price;
                return item;
            }else{
                return item;
            }
        })
        setitems(updated);
    }
    function handlenegative(uindex){
            let flag=false;
        const updated=cartitems.map((item,index)=>{
            if(index==uindex){
                if(item.qnt>1){
                    item.qnt = item.qnt - 1;
                    item.price=item.oprice*item.qnt;
                    cartlist[index].qnt=item.qnt;
                    cartlist[index].price=item.price;
                    return item;
                }else{
                    handleRemove(uindex);
                    flag=true;
                    return item;
                }
            }else{
                return item;
            }
        })
        if (!flag) {
            setitems(updated);
        }
    }

    return (
        <SafeAreaView style={{flex:1}}>
                    <Text style={{ textAlign: 'center', fontWeight: 'bold' }}>Cart Items </Text>
                    <FlatList
                        data={cartitems}
                        renderItem={({ item, index }) => <Printitem uitem={item} uindex={index} uhandleremove={handleRemove} uhandlepositive={handlepositive} uhandlenegative={handlenegative} />}
                    />
                    <PrintSummary />
        </SafeAreaView>
    )
}

const Printitem=({uitem,uindex,uhandleremove,uhandlepositive,uhandlenegative})=>{
    return (
        <View style={{flexDirection:'row',justifyContent:'space-between',padding:30,backgroundColor:'white',margin:20,alignItems:'center',borderRadius:15}}>
            <View>
            <Image
            source={uitem.imageurl}
            style={{width:100,height:100,resizeMode:'contain'}}
            />
            <Text style={{textAlign:'center',padding:10}}>{uitem.name}</Text>
            </View>
            <Text>₹{uitem.price}</Text>
            <View style={{alignItems:'center',gap:20}}>
            <View style={{flexDirection:'row',alignItems:'center',gap:8}}>
            <TouchableOpacity
                style={{ width: 30, height: 30, backgroundColor: "grey", borderTopLeftRadius: 20, borderBottomLeftRadius: 20, paddingLeft: 10, paddingTop: 4 }}
                onPress={() => uhandlepositive(uindex)}
            >
                <Text>+</Text>
            </TouchableOpacity>

            <View><Text>{uitem.qnt}</Text></View>
                    <TouchableOpacity
                        style={{
                            width: 30, height: 30, backgroundColor: uitem.qnt > 1 ? "grey" : "lightgrey", borderTopRightRadius: 20, borderBottomRightRadius: 20, paddingLeft: 10, paddingTop: 4,
                        }}
                        onPress={() => uhandlenegative(uindex)}
                    >
                        <Text>-</Text>
                    </TouchableOpacity>
            </View>
                <TouchableOpacity
                    style={{ backgroundColor: 'white', padding: 7, width: 100, borderWidth: .5 }}
                    onPress={() => uhandleremove(uindex)}
                >
                    <Text style={{ textAlign: 'center' }}>Remove</Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}

const PrintSummary=()=>{
    const [cartitems,setitems]=useState(cartlist);
    function handlePlaceorder(){
        Alert.alert('Success Order Placed!!')
    }
    let total=0;
    console.log(cartitems);
    cartitems.forEach((item,index)=>{
        total+=item.price;
    })
    return (
        <View style={{alignItems:'center',padding:10}}>
            {cartitems.length==0?
                <View><Text style={{textAlign:'center',fontWeight:'bold'}}>Cart is empty!!</Text></View>:
                <View>
                    <Text style={{ textAlign: 'center', fontWeight: 'bold' }}>No. of Items: {cartitems.length}</Text>
                    <Text style={{ textAlign: 'center', fontWeight: 'bold' }}>Total Amount: ₹{total}</Text>
                    <TouchableOpacity style={{ padding: 10, backgroundColor: 'purple', borderWidth: 4, borderColor: 'white', borderRadius: 11 }}
                        onPress={handlePlaceorder}
                    ><Text style={{ fontWeight: 'bold', color: 'white',textAlign:'center' }}>Place Order</Text></TouchableOpacity>
                </View>
            }
        </View>
    )
}