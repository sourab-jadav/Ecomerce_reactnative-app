import { View,Text } from "react-native"
import { StyleSheet } from "react-native"
import { bgStyle } from "./2globalStyles"


let Comp1=(props:{uname:string})=>{
    let msg:string="Good morning Everyone!!"
    return(
        <View style={{backgroundColor:"aqua"}}>
            <Text style={bgStyle.primarybg}>Global styles</Text>
            <Text style={compStyles.firstText}>{msg}</Text>
            <Text style={compStyles.secondText}>WElcome {props.uname}</Text>
        </View>
    )
}

let compStyles=StyleSheet.create({
    firstText:{
        color:"tomato",
        fontSize:20,  //here we are given 20 because 
        //          * these are all density independent pixels and it is a best practise to provide the value this way
        /**
         * say we have two screen 
         * one screen the resolution is 1080 -- pixel size is small
         * and another screen the resolution is 720 -- pixel size is large
         * if you do width 20px and height 20px the density will be different for both the screens
         * if you do width 20 and height 20 the density will be same for both the pixels
         */
        backgroundColor:"green"
    },
    secondText:{
        color:"blue",
        fontSize:15
    }
})

export default Comp1

