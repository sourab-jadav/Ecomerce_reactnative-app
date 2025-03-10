import { ActivityIndicator, FlatList, Pressable, SafeAreaView, SectionList, StyleSheet, Text, View } from 'react-native';
import Comp1 from './1Comp';
import { bgStyle } from './2globalStyles';
import Viewsdemo from './3Viewsdemo';
import Flatlistdemo from './5flatlistdemo';
import { StatusBar } from 'react-native';
import Sectionlistdemo from './8sectionlist';

// import Layoutdemo from './RNComponents/Layoutdemo';
import { UseEffectdemo } from './10UseEffectdemo';
import { Postlist } from './11poslist';
import { Axiosdemo } from './12axios';
import { Courseform } from './13Courseform';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { produclist } from './4product';
import Productdetails from './16ProductDetails';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { Cruddemo } from './17Cruddemo';
import Wishlist from './20wishlist';

// import Audiocomp from './RNComponents/Audiocomp';
import { Ionicons } from '@expo/vector-icons';
import * as Font from "expo-font"
import { useEffect,useState } from 'react';
import Newbutton from './button/button.andriod';

let Tab=createBottomTabNavigator()

export default function App() {
  const[isloaded,setloaded]=useState(false)
  useEffect(() => { 
    async function loadFonts() { 
          await Font.loadAsync({ 'Custom_Font': 	require('./assets/CustomFont.ttf')
          });
          setloaded(true)
    } 
    loadFonts(); 
  }, []);

if(!isloaded) {
  return(<View><Text>Loading Fonts...</Text></View>)
}
  
return(
<View style={styles.container}>
  <Newbutton/>
  <Text style={{fontFamily:"Custom_Font",fontSize:30}}>Welcome</Text>
</View>)
}

//App()=><View><Text>Welcome</Text></view>=>rendered=>useEffect()=>Loading the Font=>change state
//App()=><View><Text>Welcome</Text></view>=>rendered
const styles = StyleSheet.create({
  container: {
    flex:1,
    flexWrap:'wrap',
    flexDirection:"column",
    backgroundColor: '#fff',
    justifyContent:"center",
    alignItems:"center",
    paddingTop: StatusBar.currentHeight,
    alignContent:"space-between"
  
  },
  child2:{
    height:"20%",
    color:"red",
    backgroundColor:"slateblue"
},
child3:{
    height:"20%",
    backgroundColor:"powderblue",
},
child4:{
    height:"20%",
    backgroundColor:"grey"
}
});