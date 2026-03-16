import React from 'react';
import { View, Text, Button } from 'react-native';
import styles from './styleAdmin';

export default function Admin({ voltar }) {

  return (
    <View style={styles.container}>

      <Text style={styles.title}>Área do Admin</Text>

      <Text>Aqui o dono da loja cadastra produtos</Text>

      <Button title="Logout" onPress={voltar} />

    </View>
  );
}