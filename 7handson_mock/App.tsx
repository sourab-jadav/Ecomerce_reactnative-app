import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Button, FlatList, StyleSheet, Text, TextInput, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text>This is todolist</Text>
      <Todolist/>
      <StatusBar style="auto" />
    </View>
  );
}
interface Node{
  about:string,
  iscompleted:boolean
}
const data:Node[]=[]

export const Todolist=()=>{
  const [text,settext]=useState('');
  const [datalist,setlist]=useState(data);
  function handleAdd(){
    // data.push(text)
    const temp={
      about:text,
      iscompleted:false
    }
    data.push(temp)
    settext('')
  }
  function handleDelete(uindex){
    const updated=data.filter((item,index)=>index!==uindex)
    data.splice(uindex,1);
    setlist(updated);
  }
  function handlCompleted(uindex){
    const updated=data.map((item,index)=>{
      if(index==uindex){
        item.iscompleted=true;
        return item;
      }else{
        return item;
      }
    })
    setlist(updated);
  }
  return (
    <View>
      <TextInput placeholder='Enter Note..' value={text} onChangeText={settext} style={{borderWidth:8}}></TextInput>
      <Button onPress={handleAdd} title='ADD' />
      <FlatList
      data={datalist}
      renderItem={({item,index})=><View style={{flexDirection:'row',gap:400}}>{item.iscompleted?<Text style={{textDecorationLine:'line-through'}}>{index+1}. {item.about}</Text>:<Text>{index+1}. {item.about}</Text>}
      <Button title='Remove' onPress={()=>handleDelete(index)}/>
        <Button title='Completed' onPress={()=>handlCompleted(index)}/>
      </View>}/>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
