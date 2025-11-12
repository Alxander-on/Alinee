import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import AppNavigator from './src/navigation/AppNavigator';
import { StatusBar } from 'react-native';
import theme from './src/theme';

export default function App(): JSX.Element {
  return (
    <NavigationContainer>
      <StatusBar backgroundColor={theme.colors.black} barStyle="dark-content" />
      <AppNavigator />
    </NavigationContainer>
  );
}
