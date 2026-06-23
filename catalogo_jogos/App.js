import 'react-native-gesture-handler';
import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import TelaCadastro from './src/screens/TelaCadastro';
import TelaLista from './src/screens/TelaLista';
import TelaSobre from './src/screens/TelaSobre';
import JogosContext from './src/context/JogosContext';

const Tab = createBottomTabNavigator();

export default function App() {
  const [jogos, setJogos] = useState([]);

  return (
    <JogosContext.Provider value={{ jogos, setJogos }}>
      <NavigationContainer>
        <Tab.Navigator screenOptions={{ headerShown: false }} initialRouteName="Lista">
          <Tab.Screen name="Lista" component={TelaLista} />
          <Tab.Screen name="Cadastro" component={TelaCadastro} />
          <Tab.Screen name="Sobre" component={TelaSobre} />
        </Tab.Navigator>
      </NavigationContainer>
    </JogosContext.Provider>
  );
}