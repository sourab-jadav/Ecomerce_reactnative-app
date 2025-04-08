import { SectionList,View,Text } from "react-native"
import { sectionproducts } from "./products"
import Productitem from "./Productitem"
let Sectionlistdemo=()=>{
    return(
        <View>
        <SectionList
        sections={sectionproducts}
        renderItem={({item})=><Productitem item={item}/>}
        renderSectionHeader={({section})=><Text style={{fontWeight:"bold",marginTop:5}}>{section.title}</Text>}
        />
        </View>
    )
}

export default Sectionlistdemo