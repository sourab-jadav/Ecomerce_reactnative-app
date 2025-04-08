import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { Product } from './components/1product';
import { SafeAreaView } from 'react-native';


/**
 * importing the 3main pages of application
 */
import { Home } from './components/4Home';
import { Categories } from './components/2categories';
import { Cart } from './components/3Cart';

/**
 * importing navigation modules
 */
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

let Tab=createBottomTabNavigator()
export default function App() {
  return (
        <NavigationContainer>
          <Tab.Navigator screenOptions={{headerShown:false
            ,tabBarStyle:{...styles.bottomTabContainer}
          }}>

            <Tab.Screen name="Home" component={Home}   
            options={
              {
                title:"Home",
                tabBarIcon:(props)=><Ionicons name="home" size={30} color={"white"}/>,
                tabBarLabelStyle:{fontSize:13,color:'white',paddingBottom:10,paddingTop:8}
              }
            }/>
            <Tab.Screen name="Categories" component={Categories}
            options={
              {
                title:"Categories",
                tabBarIcon:(props)=><Ionicons name="game-controller-sharp" size={30} color={"white"}/>,
                tabBarLabelStyle:{fontSize:13,color:'white',paddingBottom:10,paddingTop:8}
              }
            }
            />

            <Tab.Screen name="Cart" component={Cart} 
            options={
              {
                title:"Cart",
                tabBarIcon:(props)=><Ionicons name="cart" size={30} color={"white"}/>,
                tabBarLabelStyle:{fontSize:13,color:'white',paddingBottom:10,paddingTop:8}
              }
            }
            />
          </Tab.Navigator>
        </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomTabContainer:{
    bottom:0,
    width:'100%',
    height:90,
    backgroundColor: "cadetblue",
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    paddingTop: 20,
    justifyContent: "center"
  }
});


/**
 * to understand how the data is being sent to the component let's understand 
 * it from the already though example
 * 
 * used the stack navigation
 * there was  a button on each product with name more details
 * on clicking it displays the details of the product 
 * 
 * 
 * now let's see how the data is being sent down the compoennt
 * to display the details of the product we need a component which accepts a prop of type product 
 * 
 * now that the compoenent is created 
 * data is sent in the flatlist and navigation is also passed as prop and this component is placed inside the stack navigation container
 */


// import { sectionproducts } from "./temp/data/Productdetails";
// import { PrintProducts } from "./temp/PrintProducts";
// import { View,Text } from "react-native";


// export default function App(){
//     return (
//         <View>
//             <PrintProducts products={sectionproducts.headphones}/>
//         </View>

//     )
// }


/**
 * temp
 */

