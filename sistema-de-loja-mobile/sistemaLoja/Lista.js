import React from 'react';
import { View, Text, Button } from 'react-native';
import styles from './styles.js/style.Lista';

export default function Lista({ usuario, irCarrinho, sair }) {

  return (
    <View style={styles.container}>

      <Text style={styles.title}>Produtos</Text>

      <Text>Produto 1 - R$ 10</Text>
      <Text>Produto 2 - R$ 20</Text>

      <Button title="Ir para carrinho" onPress={irCarrinho} />

      <Button title="Logout" onPress={sair} />

    </View>
  );
}