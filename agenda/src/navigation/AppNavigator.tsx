import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeEvents from '../screens/HomeEvents';
import AddEvent from '../screens/AddEvent';
import EventDetail from '../screens/EventDetail';
import theme from '../theme';

export type RootStackParamList = {
  HomeEvents: undefined;
  AddEvent: { onAdd?: (ev: any) => void } | undefined;
  EventDetail: { event: any } | undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator(): JSX.Element {
  return (
    <Stack.Navigator
      initialRouteName="HomeEvents"
      screenOptions={{
        headerStyle: { backgroundColor: theme.colors.black },
        headerTintColor: theme.colors.text,
        headerTitleStyle: { fontWeight: '800', color: theme.colors.olive },
        contentStyle: { backgroundColor: theme.colors.black }
      }}
    >
      <Stack.Screen name="HomeEvents" component={HomeEvents} options={{ title: 'Agenda' }} />
      <Stack.Screen name="AddEvent" component={AddEvent} options={{ title: 'Agregar Evento' }} />
      <Stack.Screen name="EventDetail" component={EventDetail} options={{ title: 'Detalle del Evento en función a lo que queremos establecer' }} />
    </Stack.Navigator>
  );
}
