import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, Alert, Button, FlatList, StyleSheet, Text, TextInput, View } from 'react-native';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { Image } from 'react-native';


export default function App() {
    const [inputval,setval]=useState('');
    const [booksdata,setdata]=useState([]);
    const [isloading,setloading]=useState(false);
    const getdata=async()=>{
        if(inputval==''){
          alert('please enter search item')
        }else{
          try {
            setloading(true);
            const res = await axios.get(`https://api.itbook.store/1.0/search/${inputval}`)
            setdata(res.data.books);
          } catch (error) {
            console.log(error);
          } finally {
            setdata((booksdata)=>{
              if(booksdata.length==0){
                alert('no books found')
                return booksdata;
              }else{
                return booksdata;
              }
            })
            setloading(false);
          }

        }
    }
    function handlePress(uindex){
      if (booksdata!=undefined) {
        const updated = booksdata.filter((item, index) => index != uindex)
        setdata(updated);
      }
    }
  return (
    <View style={styles.container}>
      <View style={{marginBottom:20}}>
        <TextInput value={inputval} onChangeText={setval} placeholder='Enter a word to search'
          style={{ borderWidth: 2, borderColor: 'grey', padding: 10, margin: 10 }}
        />
        <Button title='search' color={'blue'} onPress={getdata} />
          {
            isloading&&<ActivityIndicator color={'blue'} size={'small'}/>
          }
      </View>
      <FlatList
      data={booksdata}
      renderItem={({item,index})=><View style={{flexDirection:'row',justifyContent:'space-between',gap:40,alignItems:'flex-start'}}>
        <View>
          <Image source={{uri:`${item.image}`}}  style={{width:100,height:100}}/>
        <Text>{item.title}</Text>
        <Text>{item.price}</Text>
        </View>
        <Button title='Remove' onPress={()=>handlePress(index)} color={'red'}/>
      </View>}
      ItemSeparatorComponent={<View style={{height:20}}></View>}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
