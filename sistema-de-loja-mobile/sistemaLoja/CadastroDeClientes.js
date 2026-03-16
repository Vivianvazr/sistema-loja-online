import React, { useState } from 'react';
import { View, Text, TextInput, Button } from 'react-native';
import styles from './styles.js/styleCadastro';

export default function CadastroDeClientes({ voltar }) {

  const [usuario, setUsuario] = useState('');
  const [cpf, setCpf] = useState('');

  function cadastrar() {

    if (usuario === "" || cpf === "") {
      alert("Preencha tudo");
      return;
    }

    alert("Cliente cadastrado!");
    voltar();
  }

  return (
    <View style={styles.container}>

      <Text style={styles.title}>Cadastro</Text>

      <TextInput
        style={styles.input}
        placeholder="Usuário"
        onChangeText={setUsuario}
      />

      <TextInput
        style={styles.input}
        placeholder="CPF"
        onChangeText={setCpf}
      />

      <Button title="Cadastrar" onPress={cadastrar} />

      <Button title="Voltar" onPress={voltar} />

    </View>
  );
}