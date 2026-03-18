import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, Button, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useEffect, useState } from 'react';

function RenderizarDados({ nomeAluno, cursoAluno, disciplinaAluno, descricaoAluno }) {
  return (
    <View style={styles.resultado}>
      <Text>Nome: {nomeAluno}</Text>
      <Text>Curso: {cursoAluno}</Text>
      <Text>Disciplina: {disciplinaAluno}</Text>
      <Text>Descrição: {descricaoAluno}</Text>
    </View>
  );
}

export default function App() {
  const [nomeAluno, setNomeAluno] = useState("");
  const [cursoAluno, setCursoAluno] = useState("");
  const [disciplinaAluno, setDisciplinaAluno] = useState("");
  const [descricaoAluno, setDescricaoAluno] = useState("");
  const [mostrarDados, setMostrarDados] = useState(false);

  useEffect(() => {
    console.log("Componente carregado...")
  } , [mostrarDados]);
  

  return (
    <SafeAreaView style={styles.container}>
      <Image 
        source={require("./assets/transferir.jpg")}
        style={styles.image}/>


      <TextInput 
        placeholder="Digite seu nome"
        onChangeText={setNomeAluno}
        style={styles.input}
      />

      <TextInput 
        placeholder="Digite seu curso"
        style={styles.input}
        maxLength={45}
        onChangeText={setCursoAluno}
      />

      <TextInput 
        placeholder="Digite sua disciplina"
        style={styles.input}
        maxLength={45}
        onChangeText={setDisciplinaAluno}
      />

      <TextInput 
        placeholder="Digite sua descrição"
        style={styles.input}
        onChangeText={setDescricaoAluno}
      />

      <Button 
        title="Enviar"
        onPress={() => setMostrarDados(!mostrarDados)}
      />

      {mostrarDados && (
        <RenderizarDados 
          nomeAluno={nomeAluno} 
          cursoAluno={cursoAluno} 
          disciplinaAluno={disciplinaAluno} 
          descricaoAluno={descricaoAluno} 
        />
      )}

      <StatusBar style="auto" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'flex-start',
  },

  input: {
    borderWidth: 1,
    marginBottom: 10,
    padding: 8,
    borderRadius: 5,
  },
  resultado: {
    marginTop: 40,
  },

  image: {
    height: 125,
    width: 300,
    resizeMode: "stretch",
    borderRadius: 25,
  }
});