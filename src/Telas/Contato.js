import React from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity
} from 'react-native';

import styles from './style';

export default function Contato() {
  return (
    <View style={styles.contatoContainer}>
      <Text style={styles.contatoTitulo}>
        Entre em Contato
      </Text>

      <View style={styles.cardContato}>
        <Text>Nome: Caio Bueno</Text>
        <Text>Email: reservacaiobueno2008@gmail.com</Text>
        <Text>GitHub: github.com/caiobueno55</Text>
        <Text>LinkedIn: linkedin.com</Text>
        <Text>Projeto: GlicNutri</Text>
        <Text>Cidade: Curitiba - PR</Text>
      </View>

      <Text style={styles.msgTitulo}>
        Enviar Mensagem
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Digite seu nome"
      />

      <TextInput
        style={styles.inputMensagem}
        placeholder="Digite sua mensagem"
        multiline
      />

      <TouchableOpacity style={styles.botao}>
        <Text style={styles.botaoTexto}>
          Enviar
        </Text>
      </TouchableOpacity>
    </View>
  );
}