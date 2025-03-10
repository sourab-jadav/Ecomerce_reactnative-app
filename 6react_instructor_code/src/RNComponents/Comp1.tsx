import { View,Text } from "react-native"
import { StyleSheet } from "react-native"
import { bgStyle,textStyle } from "./globalstyles"

let Comp1=(props:{uname:string})=>{
    let msg:string="Good morning Everyone!!"
    return(
        <View style={{backgroundColor:"aqua"}}>
            <Text style={[bgStyle.primarybg,textStyle.primaryTxt,{backgroundColor:"tomato"}]}>Global styles</Text>
            <Text style={samplestyles.first_text}>{msg}</Text>
            <Text style={compstyles.secondText}>WElcome {props.uname}</Text>
        </View>
    )
}

let compstyles=StyleSheet.create({
    firstText:{
     color:"tomato",
     fontSize:20,
    },
    secondText:{
      color:"blue",
      fontSize:15
    }

})

let samplestyles={
    first_text:{backgroundColor:"powderblue"},
    second_text:{}
}


export default Comp1



//background-color=>backgroundColor
//font-size=>fontSize
//color=>color