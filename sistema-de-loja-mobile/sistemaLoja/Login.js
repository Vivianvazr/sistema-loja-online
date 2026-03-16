import React, { useState } from 'react';
import { Text, View, TextInput, Button, ImageBackground } from 'react-native';
import styles from './styles.js/styleLogin';

export default function Login({ irParaLista, irParaAdmin, irParaCadastro, setUsuario }) {

  const [usuario, setUser] = useState('');
  const [cpf, setCpf] = useState('');

  function verificaUsuario() {

    
    if (usuario === "admin" && cpf === "123") {
      irParaAdmin();
      return;
    }

 
    if (usuario !== "" && cpf !== "") {
      setUsuario(usuario);
      irParaLista();
    } else {
      alert("Usuário ou CPF incorretos");
    }
  }

  return (
    <ImageBackground
      source={require('./assets/fotoFundo.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.container}>

        <Text style={styles.title}>Tela de Login</Text>

        <TextInput
          style={styles.input}
          placeholder="Digite o usuário"
          value={usuario}
          onChangeText={setUser}
        />

        <TextInput
          style={styles.input}
          placeholder="Digite seu CPF"
          value={cpf}
          onChangeText={setCpf}
          keyboardType="numeric"
        />

        <Button title="Login" onPress={verificaUsuario} />

        <Button title="Criar conta" onPress={irParaCadastro} />

      </View>
    </ImageBackground>
  );
}