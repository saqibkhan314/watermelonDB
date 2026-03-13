import { FlatList, SafeAreaView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import {database} from './data/DB.js'

const App = () => {

  const [showCard , setShowCard] = useState(false);
  const [title , setTitle] = useState('');
  const [desc , setDesc] = useState('');
  const [notes, setNotes] = useState('');
  const[type, setType] = useState('new')

  const [selectedId, setSelectedId] = useState('')


  useEffect(() => {
    getNotes()
  },[])

  const getNotes = ()=> {
    const notesData = database.collections.get("notes")
    console.log('notesData ======>>>>>> ', notesData);
    notesData.query().observe().forEach(item => {
      console.log('item ======>>>>> ', item);
      const temp = []
      item.forEach(data => {
        temp.push(data._raw)
      })
      setNotes(temp)
    })
    
  }
  const addNotes = async ()=> {

    await database.write(async () => {
    const newNote = await database.get('notes').create(note => {
      note.note = title
      note.desc = desc
    })
    console.log('saved ====>>>>> ');
    setShowCard(false)
    setTitle('')
    setDesc('')
    getNotes()
    })
  }
  const updateNotes = async ()=> {
    await database.write(async () => {
  const note = await database.get('notes').find(selectedId)
  await note.update((item) => {
    item.note = title
    item.desc=desc
  })

  setType('new')
  setTitle('')
  setDesc('')
  setShowCard(false)
  getNotes()
})
  }
  const deleteNotes = async (id)=> {
     await database.write(async () => {

      const note = await database.get("notes").find(id)
      await note.destroyPermanently()
      getNotes()
     })
  }

  return (
   <SafeAreaView style={{flex: 1, backgroundColor: '#fff'}}>  
    {showCard && (
      <View style={{width: '90%', paddingBottom: 20, backgroundColor: 'white', shadowColor: 'rgba(0,0,0,.5)' , alignSelf: 'center',  padding: 10, marginTop: 20, borderRadius: 8, shadowOpacity:0.5, elevation: 5 }}>

    <Text style={{alignSelf: 'center', marginTop: 10, fontSize: 18}}>
      {type === 'new' ? 'Add Note' : 'Update Note'}
    </Text>

    <TextInput placeholder='Enter Note Title' placeholderTextColor='#000' style={{width:'90%', height:50, borderWidth: 0.5, alignSelf: 'center', marginTop: 20, paddingLeft:20}} value={title} onChangeText={txt => setTitle(txt)}/>

    <TextInput placeholder='Enter Note Desc' placeholderTextColor='#000' style={{width:'90%', height:50, borderWidth: 0.5, alignSelf: 'center', marginTop: 20, paddingLeft:20}}  value={desc} onChangeText={txt => setDesc(txt)}/>   

      <TouchableOpacity style={{
      width: '90%',
      marginTop:20,
      height: 50,
      borderRadius: 8,
      backgroundColor: 'purple',
     
      alignSelf: 'center',
      justifyContent:'center',
      alignItems: 'center'
    }} onPress={() => {

      if(type === 'new') addNotes()
      else updateNotes()
      
      }}>
      <Text style={{color: 'white', fontSize: 18 }}>
        {type === 'new' ? 'Add New Note' : 'Update Note'}
      </Text>
    </TouchableOpacity> 

     <TouchableOpacity style={{
      width: '90%',
      marginTop:20,
      height: 50,
      borderRadius: 8,
     borderColor: 'purple',
     borderWidth: 1,
      alignSelf: 'center',
      justifyContent:'center',
      alignItems: 'center'
    }} onPress={() => setShowCard(false)}>
      <Text style={{color: 'purple', fontSize: 18 }}>Cancel</Text>
    </TouchableOpacity> 

   </View>
    )}

    <FlatList 
     data={notes}
     renderItem={({item, index}) => {
      console.log('item in flatlist =====>>>>> ', item);
      
      return (
        <View style={{width: '98%', height: 50, alignSelf: 'center', borderWidth: 0.5, marginTop: 10,paddingTop: 5, paddingLeft: 20, flexDirection: 'row', justifyContent:'space-between', alignItems:'center', paddingRight: 10}}>
          <View>
             <Text style={{fontSize: 15 }}>{item.note}</Text>
          <Text style={{fontSize: 15 }}>{item.desc}</Text>
          </View>

          <View>

            <Text style={{color:'red'}} onPress={() => deleteNotes(item.id)}>Delete</Text>
            <Text style={{color:'Blue'}} onPress={() => {
              setType('edit')
              setTitle(item.note)
              setDesc(item.desc)
              setSelectedId(item.id)
              setShowCard(true)
            }}>Edit</Text>
          </View>
         
        </View>
      )
     }}
    />
    <TouchableOpacity style={{
      width: '90%',
      bottom:30,
      height: 60,
      backgroundColor: 'purple',
      position: 'absolute',
      alignSelf: 'center',
      justifyContent:'center',
      alignItems: 'center'
    }} onPress={() => setShowCard(true)}>
      <Text style={{color: 'white', fontSize: 18 }}>Add New Note</Text>
    </TouchableOpacity>
   </SafeAreaView>
  )
}

export default App

const styles = StyleSheet.create({
 
})