import React from 'react';
import { StatusBar } from 'react-native';

import Home from './src/Telas/Home';
import Portfolio from './src/Telas/Portfolio';
import Contato from './src/Telas/Contato';

import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { MaterialIcons } from '@expo/vector-icons';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar
        barStyle="light-content"
        backgroundColor="darkblue"
      />

      <Tab.Navigator
        screenOptions={{
          tabBarActiveBackgroundColor: 'green',
          tabBarActiveTintColor: 'black',
          tabBarLabelPosition: 'below-icon',
          tabBarLabelStyle: {
            fontSize: 20,
          },
        }}
      >
        <Tab.Screen
          name="Home"
          component={Home}
          options={{
            headerShown: false,
            tabBarIcon: () => (
              <MaterialIcons
                name="home"
                size={20}
                color="blue"
              />
            ),
          }}
        />

        <Tab.Screen
          name="Portfolio"
          component={Portfolio}
          options={{
            headerShown: false,
            tabBarIcon: () => (
              <MaterialIcons
                name="style"
                size={20}
                color="purple"
              />
            ),
          }}
        />

        <Tab.Screen
          name="Contato"
          component={Contato}
          options={{
            headerShown: false,
            tabBarIcon: () => (
              <MaterialIcons
                name="person"
                size={20}
                color="darkred"
              />
            ),
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}