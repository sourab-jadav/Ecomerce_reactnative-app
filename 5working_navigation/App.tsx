import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { Fetch_axios_demo } from './components/1fetch_axios';
import { Navigation } from './components/2navigation';
import { NavigationContainer } from "@react-navigation/native"
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs"
import { createNativeStackNavigator } from "@react-navigation/native-stack"
import { Comp1 } from './components/3nav_comp1';
import { Comp2 } from './components/4nav_comp2';
const Tab=createBottomTabNavigator();
const Stack=createNativeStackNavigator();
// here we are practising the stack component
export const StackComp=()=>{
  return (
            <Stack.Navigator screenOptions={{headerShown:false}}>
                <Stack.Screen name='comp2' component={Comp2} />
            </Stack.Navigator>
  )
}
export default function App() {
  return (
    <View style={styles.container}>
            <NavigationContainer>
                <Tab.Navigator screenOptions={{tabBarStyle:{width:'100vw'}}}>
                    <Tab.Screen name="Comp1" component={Comp1} />
                    <Tab.Screen name='stk' component={StackComp}/>
                </Tab.Navigator>
            </NavigationContainer>
        </View>
  );
}

const styles = StyleSheet.create({
  container: {
    // flex: 1,
    // backgroundColor: '#fff',
    // alignItems: 'center',
    // justifyContent: 'center',
  },
});
