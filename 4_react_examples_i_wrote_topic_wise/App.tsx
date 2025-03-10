// import { StatusBar } from 'expo-status-bar';
// import { StyleSheet, Text, View } from 'react-native';
// // import c from './components/1Comp';
// import { bgStyle } from './components/2globalStyles';

// export default function App() {
//   return (
//     <View style={[styles.container,bgStyle.primarybg]}>
//       <Text>Open up App.tsx to start working on your app!</Text>
//       <StatusBar style="auto" />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#fff',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
// });



// import { StatusBar } from 'expo-status-bar';
// import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
// import Comp1 from './components/1Comp';
// import { bgStyle } from './components/2globalStyles';
// import Flatlistdemo from './components/5flatlistdemo';
 
// export default function App() {
//   return (
//     <View style={[styles.container,bgStyle.primarybg]}>
//       This is parent text
//       <Text>Open up App.tsx to start working on your app!</Text> */}
//       {/* <Comp1 uname="Sachin"/>Comp1() */}
//       {/* <StatusBar style="auto" />
//     {/* <Flatlistdemo/> */}
//     </View>
//   );
// }
 
 
// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#fff',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
// });




// export default function App() {
//   return (
//     <SafeAreaView>
//     <View style={[styles.container]}>
//       {/*<Viewsdemo/>*/}
//       <Flatlistdemo/>
//     </View>
// </SafeAreaView>
//   );
// }


// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#fff',
//     alignItems: 'center',
//     justifyContent: 'start',
//     paddingTop:StatusBar.currentHeight,
//     color:"yellow"
//   },
// });


import Sectionlistdemo from './components/8sectionlist';
import Flatlistdemo from './components/5flatlistdemo';
import Viewsdemo from './components/3Viewsdemo';
import { UseEffectdemo } from './components/10UseEffectdemo';
import { SafeAreaView, View } from 'react-native';
import { StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Postlist } from './components/11poslist';
import { Axiosdemo } from './components/12axios';
import { Courseform } from './components/13Courseform';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Pressable } from 'react-native';
import Productdetails from './components/16ProductDetails';
import { useEffect, useState } from 'react';

let Stack =createNativeStackNavigator()
// export default function App() {
//   return (
//     <SafeAreaView style={[styles.container]}>
//       {/* <Viewsdemo/> */}
//       <Flatlistdemo/>
//       {/* <Sectionlistdemo/> */}
//       {/* <UseEffectdemo/> */}
//     {/* <Postlist/> */}

//         {/* <Axiosdemo/> */}
//     {/* <Courseform/> */}
//     </SafeAreaView>
//   );
// }


/**
 * implementing the navigation
 * the components Home and Axiosdemo 
 * will receive navigation as a prop and you can destructure it and use it
 * styling the header 
 * 
 * 
 */
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{
        title:"Welcome",
        headerStyle:{
          backgroundColor:"tomato"
        },
        headerTitleStyle:{
          fontWeight:"bold"
        },
        // headerRight:()=>(
        //      <Pressable onPress={()=>alert("menu pressed")}><Text>Menu</Text></Pressable>
        // ),
      }}>
        <Stack.Screen name={"Home"} component={Flatlistdemo}/>
        <Stack.Screen name={"Axiosdemo"} component={Axiosdemo}/>
        <Stack.Screen name={"Courseform"} component={Courseform}/>
        <Stack.Screen name={"productdetails"} component={Productdetails}/>

      </Stack.Navigator>
    </NavigationContainer>
  );
}


// import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

// let Tab=createBottomTabNavigator()
// export default function App() {
//   return (
//     <NavigationContainer>
//       <Tab.Navigator>
//         <Tab.Screen name="Home" component={Viewsdemo}/>
//         <Tab.Screen name="Axiosdemo" component={Axiosdemo}/>
//         <Tab.Screen name="Courseform" component={Courseform}/>
//       </Tab.Navigator>
//     </NavigationContainer>
//   );
// }



import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Cruddemo } from './components/17Cruddemo';
import Wishlist from './components/20wishlist';
import { Ionicons } from '@expo/vector-icons';

let Tab=createBottomTabNavigator()
export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator screenOptions={{tabBarActiveTintColor:"tomato",
        tabBarActiveBackgroundColor:'gold'
      }}>
        <Tab.Screen name="Home" component={Viewsdemo}/>
        <Tab.Screen 
        options={
          {
            title:"userlist",
            tabBarIcon:(props)=><Ionicons name='people' size={15} color={"blue"}/>
          }
        }
        name="Home" component={Cruddemo}/>
        {/* <Tab.Screen name="Axiosdemo" component={Axiosdemo}/> */}
        <Tab.Screen name="Axiosdemo" component={Wishlist}/>
        <Tab.Screen name="Courseform" component={Courseform}/>
      </Tab.Navigator>
    </NavigationContainer>
  );
}
 
// import * as Font from 'expo-font'
// import { Text } from 'react-native';
// import { useSafeAreaFrame } from 'react-native-safe-area-context';
// export default function App(){
//   const [isloaded,setloaded]=useState(false)
//   useEffect(()=>{
//     async function loadFonts(){
//       await Font.loadAsync({'Custoom_Font':require('./assets/CustomFont.ttf')});
//       setloaded(true)
//     }
//     loadFonts();
//   },[])
//   if (!isloaded) {
//     return (<View>Loading Fonts</View>)
//   }
//   return(
//     <View style={styles.container}>
//       <Text style={{fontFamily:"Custom_Font"}}></Text>
//     </View>
//   )
// }
 
// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#fff',
//     alignItems: 'center',
//     // paddingTop:StatusBar.currentHeight,
//     // justifyContent: 'start'
//   },
// });


/**
 * working with drawer navigator
 */