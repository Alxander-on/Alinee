import { createStackNavigator } from '@react-navigation/stack';
import { HomeDatosRandom } from '../screens/datosrandom/HomeDatosRandom';
import { FormDatosRandom } from '../screens/datosrandom/FormDatosRandom';

export type DatosRandomStackParams = {
  HomeDatosRandom: undefined;
  FormDatosRandom: any | undefined;
};

export const DatosRandomNavigator = () => {
  const Stack = createStackNavigator<DatosRandomStackParams>();

  return (
    <Stack.Navigator initialRouteName="HomeDatosRandom">
      <Stack.Screen name="HomeDatosRandom" component={HomeDatosRandom} options={{ title: 'DatosRandom' }} />
      <Stack.Screen name="FormDatosRandom" component={FormDatosRandom} options={{ title: 'Formulario DatosRandom' }} />
    </Stack.Navigator>
  );
};
