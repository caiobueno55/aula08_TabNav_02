import React from 'react';
import { View, Text } from 'react-native';
import styles from './style';

export default function Home() {
  return (
    <View style={styles.container}>
      <View style={styles.homeBox}>
        <Text style={styles.titulo}>
          Página Home
        </Text>

        <Text style={styles.subtitulo}>
          Bem-vindo(a)
        </Text>

        <Text style={styles.componente}>
          Desenvolvido por
        </Text>

        <Text style={styles.destaque}>
          Caio Bueno
        </Text>
      </View>

      <View style={styles.rodape}>
        <Text style={styles.rodapeTexto}>
          Caio Bueno - 2026
        </Text>
      </View>
    </View>
  );
}