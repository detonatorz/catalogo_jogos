import React, { useContext } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';

import JogosContext from '../context/JogosContext';

export default function TelaLista() {
  const { jogos, setJogos } = useContext(JogosContext);

  function removerJogo(id) {
    const novaLista = jogos.filter(jogo => jogo.id !== id);
    setJogos(novaLista);
  }

  function renderItem({ item }) {
    return (
      <View style={styles.card}>
        <Text style={styles.titulo}>{item.nome}</Text>
        <Text>Gênero: {item.genero}</Text>
        <Text>Plataforma: {item.plataforma}</Text>
        <Text>Preço: R$ {item.preco}</Text>
        <TouchableOpacity style={styles.botao} onPress={() => removerJogo(item.id)}>
          <Text style={styles.textoBotao}>Remover</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={jogos}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ListEmptyComponent={<Text style={styles.emptyText}>Nenhum jogo cadastrado.</Text>}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  card: {
    margin: 10,
    padding: 15,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
  },
  titulo: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  botao: {
    marginTop: 10,
    backgroundColor: 'red',
    padding: 10,
    borderRadius: 5,
  },
  textoBotao: {
    color: '#fff',
    textAlign: 'center',
  },
  emptyText: {
    padding: 16,
    textAlign: 'center',
    color: '#666',
  },
});