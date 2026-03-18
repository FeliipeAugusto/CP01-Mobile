import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Review({ nomeAluno, cursoAluno, disciplinaAluno, descricaoAluno}) {
    return (
        <>
            <Text>Nome Aluno:{nomeAluno}</Text>
            <Text>Curso Aluno:{cursoAluno}</Text>
            <Text>Disciplina Aluno:{disciplinaAluno}</Text>
            <Text>Descrição Aluno:{descricaoAluno}</Text>
            

        </>

    )

}