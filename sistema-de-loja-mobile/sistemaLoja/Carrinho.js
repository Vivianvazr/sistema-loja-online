import React from 'react';
import { View, Text, Button } from 'react-native';
import styles from './styles.js/styleCarrinho';

export default function Carrinho({ voltar }) {

  return (
    <View style={styles.container}>

      <Text style={styles.title}>Carrinho</Text>

      <Text>Seu carrinho está vazio</Text>

      <Button title="Voltar" onPress={voltar} />

    </View>
  );
}