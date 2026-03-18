import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';

export default function App() {
  const[nomeAluno,setNomeAluno]=useState("")
  const[cursoAluno,setCursoAluno]=useState("")
  const[disciplinaAluno,setDisciplinaAluno]=useState("")
  const[descricaoAluno,setDescricaoAluno]=useState("")
  const[mostrarDados,setMostrarDados]=useState(false)


    return (
    <View style={styles.container}>
      <Image 

      />
      <TextInput placeholder="Digite seu nome"
       onChangeText={setNomeAluno}
       style={styles.input}
       />


      <TextInput 
        placeholder='Digite seu curso'
        style={styles.input}
        maxLength={45}
        onChangeText={setCursoAluno}
      />

      <TextInput 
        placeholder='Digite sua disciplina'
        style={styles.input}
        maxLength={45}
        onChangeText={setDisciplinaAluno}
      />

        <TextInput 
        placeholder='Digite sua descrição'
        style={styles.input}
        onChangeText={setDescricaoAluno}
      />

    <Button 
      title='Enviar'
      onPress={()=>setMostrarDados(!mostrarDados)}
    />

    {mostrarDados&&<RenderizarDados nomeAluno={nomeAluno} cursoAluno={cursoAluno} disciplinaAluno={disciplinaAluno} descricaoAluno={descricaoAluno}/>}

   

      <StatusBar style="auto" />
    </View>
  );
}