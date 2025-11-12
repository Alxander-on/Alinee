import { createStackNavigator } from '@react-navigation/stack';
import { HomeIncidente } from '../screens/incidentes/HomeIncidente';
import { FormIncidente } from '../screens/incidentes/FormIncidente';

export type IncidenteStackParams = {
  HomeIncidente: undefined;
  FormIncidente: any | undefined;
};

export const IncidenteNavigator = () => {
  const Stack = createStackNavigator<IncidenteStackParams>();

  return (
    <Stack.Navigator screenOptions={{ headerShown: true }}>
      <Stack.Screen name="HomeIncidente" component={HomeIncidente} options={{ title: 'Incidentes' }} />
      <Stack.Screen name="FormIncidente" component={FormIncidente} options={{ title: 'Formulario de Incidente' }} />
    </Stack.Navigator>
  );
};
