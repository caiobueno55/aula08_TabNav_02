import React from 'react';
import {
  View,
  Text,
  SectionList
} from 'react-native';

import styles from './style';

const dados = [
  {
    title: 'Acadêmicos',
    data: [
      'Análise e Desenvolvimento de Sistemas',
      'Desenvolvimento Mobile',
      'Banco de Dados'
    ]
  },
  {
    title: 'Projetos Web',
    data: [
      'Sistema Financeiro Pessoal',
      'Sistema de Gestão Financeira',
      'Portfólio Web'
    ]
  },
  {
    title: 'Projetos Mobile',
    data: [
      'GlicNutri',
      'App de Controle de Tarefas',
      'App de Nutrição'
    ]
  },
  {
    title: 'Outros Projetos',
    data: [
      'Jogo Tetris Java',
      'Integração FreeStyle Libre',
      'Dashboard Nutricionista'
    ]
  }
];

export default function Portfolio() {
  return (
    <View style={styles.portfolioContainer}>
      <Text style={styles.portfolioTitulo}>
        Meu Portfólio
      </Text>

      <SectionList
        sections={dados}
        keyExtractor={(item, index) => item + index}
        renderSectionHeader={({ section }) => (
          <Text style={styles.sectionHeader}>
            {section.title}
          </Text>
        )}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.cardTexto}>
              {item}
            </Text>
          </View>
        )}
      />
    </View>
  );
}