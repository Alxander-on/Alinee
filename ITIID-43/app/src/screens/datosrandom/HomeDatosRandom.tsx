import React, { useEffect } from 'react';
import { View, FlatList, Text, ActivityIndicator } from 'react-native';
import { useDatosRandomApi } from '../../hooks/useDatosRandomApi';
import { Fab } from '../../components/Fab';
import { BtnTouch } from '../../components/BtnTouch';
import { appTheme } from '../../themes/appTheme';

export const HomeDatosRandom = ({ navigation }: any) => {
  const { items, isLoading, load } = useDatosRandomApi();

  useEffect(() => {
    const un = navigation.addListener('focus', () => load());
    return un;
  }, [navigation]);

  if (isLoading) return <ActivityIndicator size="large" color="#1b9c85" />;

  return (
    <View style={[appTheme.datosContainer, { backgroundColor: '#e8f0fe' }]}>
      <View
        style={[
          appTheme.datosHeader,
          {
            backgroundColor: '#1e3a8a',
            paddingVertical: 14,
            borderRadius: 10,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 3 },
            shadowOpacity: 0.25,
            shadowRadius: 4,
            elevation: 5,
          },
        ]}
      >
        <Text
          style={[
            appTheme.datosHeaderText,
            { color: '#f0f9ff', fontSize: 22, fontWeight: '800', letterSpacing: 0.6 },
          ]}
        >
          Datos Random
        </Text>
      </View>

      <FlatList
        data={items}
        keyExtractor={(i) => (i.id || 0).toString()}
        renderItem={({ item }) => (
          <View
            style={[
              appTheme.datosCard,
              {
                backgroundColor: '#ffffff',
                borderRadius: 12,
                padding: 14,
                marginVertical: 8,
                marginHorizontal: 10,
                borderWidth: 1,
                borderColor: 'rgba(37, 99, 235, 0.25)',
                shadowColor: '#1e3a8a',
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.2,
                shadowRadius: 4,
                elevation: 4,
              },
            ]}
          >
            <Text
              style={{
                fontWeight: '800',
                fontSize: 18,
                color: '#1e3a8a',
                marginBottom: 4,
              }}
            >
              {item.etiqueta || 'Sin etiqueta'}
            </Text>
            <Text
              style={{
                color: '#2563eb',
                fontSize: 15,
                marginBottom: 8,
                fontWeight: '500',
              }}
            >
              {item.telefono}
            </Text>
            <BtnTouch titulo="Ver / Editar" color="#2563eb" action={() => navigation.navigate('FormDatosRandom', item)} />
          </View>
        )}
      />

      <Fab titulo="+" position="button_right" action={() => navigation.navigate('FormDatosRandom')} />
    </View>
  );
};
