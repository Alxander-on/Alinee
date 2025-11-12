import React, { useEffect, useState } from 'react';
import { View, FlatList, RefreshControl, ActivityIndicator, Text } from 'react-native';
import { StackScreenProps } from '@react-navigation/stack';
import { IncidenteStackParams } from '../../navigator/IncidenteNavigator';
import { useIncidenteApi } from '../../hooks/useIncidenteApi';
import { IncidenteCard } from '../../components/IncidenteCard';
import { Fab } from '../../components/Fab';
import { appTheme } from '../../themes/appTheme';

interface Props extends StackScreenProps<IncidenteStackParams, 'HomeIncidente'> {}

export const HomeIncidente = ({ navigation }: Props) => {
  const { loadIncidentes, incidentes, isLoading } = useIncidenteApi();
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      loadIncidentes();
    });
    return unsubscribe;
  }, [navigation]);

  const onRefresh = async () => {
    setRefreshing(true);
    await loadIncidentes();
    setRefreshing(false);
  };

  if (isLoading && !refreshing) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#0000ff" />
        <Text style={{ marginTop: 10 }}>Cargando incidentes...</Text>
      </View>
    );
  }

  return (
    <View style={appTheme.incidenteContainer}>
      <View style={appTheme.incidenteHeader}>
        <Text style={appTheme.incidenteHeaderText}>Incidentes cargados: {incidentes.length}</Text>
      </View>

      <FlatList
        data={incidentes}
        keyExtractor={item => item.id_incidente?.toString() || Math.random().toString()}
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={["#0000ff"]} tintColor="#0000ff" />}
        contentContainerStyle={{ paddingHorizontal: 10, paddingTop: 10, flexGrow: 1 }}
        renderItem={({ item }) => (
          <IncidenteCard
            incidente={item}
            onPress={() => navigation.navigate('FormIncidente', item)}
          />
        )}
      />

  <Fab titulo="+" position="button_right" action={() => navigation.navigate('FormIncidente')} />
    </View>
  );
};
