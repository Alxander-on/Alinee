import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { DrawerNavigator } from './src/navigator/DrawerNavigator';
import { AuthProvider } from './src/context/AuthContext';
//import { TareaNavigator } from './src/navigator/TareaNavigator';
//import { PokemonNavigator } from './src/navigator/PokemonNavigator';
//import { StackNav } from './src/navigator/StackNav';
//import { PrimerScreen } from './src/screens/PrimerScreen';
//import { MiPrimerDiseno } from './src/screens/MiPrimerDiseno';
//import { PrimerComponente } from './src/screens/PrimerComponente';
//import { ContadorScreen } from './src/screens/ContadorScreen';
//import { ComponenteStyle } from './src/screens/ComponenteStyle';
//import { ContadorReducerScreen } from './src/screens/ContadorReducerScreen';
//import { MiPrimerScreen } from './src/screens/MiPrimerScreen-maestro';
//import { MiPrimerDiseno } from './src/screens/MiPrimerDiseno-maestro';
//import { MiPrimerContador } from './src/screens/MiPrimerContador-maestro';

const App = () => {
    return (
        <NavigationContainer>
            <AuthProvider>
                <DrawerNavigator />
            </AuthProvider>
        </NavigationContainer>
    );
}

export default App;
