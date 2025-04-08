
import { FlatList, Pressable, SafeAreaView, SectionList, StyleSheet, Text, View } from 'react-native';
import Comp1 from './RNComponents/Comp1';
import { bgStyle } from './RNComponents/globalstyles';
import Viewsdemo from './RNComponents/Viewsdemo';
import Flatlistdemo from './RNComponents/Flatlistdemo';
import { StatusBar } from 'react-native';
import Sectionlistdemo from './RNComponents/Sectionlistdemo';
import Layoutdemo from './RNComponents/Layoutdemo';
import UseEffectdemo from './RNComponents/Useeffectdemo';
import Postlist from './RNComponents/Postlist';
import Axiosdemo from './RNComponents/Axiosdemo';
import Courseform from './RNComponents/Courseform';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { produclist } from './RNComponents/products';
import Productdetails from './RNComponents/Productdetails';

let Stack=createNativeStackNavigator()

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{
        headerStyle:{
          backgroundColor:"tomato"
        },
        headerTitleStyle:{
          fontWeight:"bold"
        },
        headerRight:()=>(<Pressable onPress={()=>alert("menu pressed")}><Text>menu</Text></Pressable>)
      }}>
        <Stack.Screen name={"Home"} component={Viewsdemo}/>
        <Stack.Screen name={"Axiosdemo"} component={Axiosdemo}/>
        <Stack.Screen name={"courseform"} component={Courseform}/>
        <Stack.Screen name={"productlist"} component={Flatlistdemo}/>
        <Stack.Screen name={"productdetails"} component={Productdetails}/>
      </Stack.Navigator>
    </NavigationContainer>
  );
}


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
