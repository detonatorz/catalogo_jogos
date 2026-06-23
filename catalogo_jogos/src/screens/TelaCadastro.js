import React, { useState, useContext } from 'react';
import {View, TextInput, Button, StyleSheet} from 'react-native';

import JogosContext from '../context/JogosContext';

export default function TelaCadastro() {

  const { jogos, setJogos } = useContext(JogosContext);

  const [nome, setNome] = useState('');
  const [genero, setGenero] = useState('');
  const [plataforma, setPlataforma] = useState('');
  const [preco, setPreco] = useState('');

  function cadastrarJogo() {

    if (
      nome === '' ||
      genero === '' ||
      plataforma === '' ||
      preco === ''
    ) {
      return;
    }

    const novoJogo = {
      id: String(Date.now()),
      nome,
      genero,
      plataforma,
      preco
    };

    setJogos([
      ...jogos,
      novoJogo
    ]);

    setNome('');
    setGenero('');
    setPlataforma('');
    setPreco('');
  }

  return (
    <View style={styles.container}>

      <TextInput
        style={styles.input}
        placeholder="Nome do jogo"
        value={nome}
        onChangeText={setNome}
      />

      <TextInput
        style={styles.input}
        placeholder="Gênero"
        value={genero}
        onChangeText={setGenero}
      />

      <TextInput
        style={styles.input}
        placeholder="Plataforma"
        value={plataforma}
        onChangeText={setPlataforma}
      />

      <TextInput
        style={styles.input}
        placeholder="Preço"
        value={preco}
        onChangeText={setPreco}
        keyboardType="numeric"
      />

      <Button
        title="Cadastrar Jogo"
        onPress={cadastrarJogo}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex:1,
    padding:20
  },

  input: {
    borderWidth:1,
    marginBottom:10,
    padding:10,
    borderRadius:5
  }
});