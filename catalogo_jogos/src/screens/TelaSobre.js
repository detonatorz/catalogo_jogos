import React from 'react';
import {View, Text, StyleSheet} from 'react-native';

export default function TelaSobre() {

  return (
    <View style={styles.container}>

      <Text style={styles.texto}>
        Catálogo de Jogos
      </Text>

      <Text>
        Aplicativo desenvolvido em
        React Native para gerenciamento
        de jogos.
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({

  container:{
    flex:1,
    justifyContent:'center',
    alignItems:'center',
    padding:20
  },

  texto:{
    fontSize:24,
    marginBottom:20
  }

});