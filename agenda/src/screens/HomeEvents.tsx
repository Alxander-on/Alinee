import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, ImageBackground } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../navigation/AppNavigator';
import theme from '../theme';

type HomeNavProp = NativeStackNavigationProp<RootStackParamList, 'HomeEvents'>;

const sample = [
  { id: '1', title: 'Concierto de Junior H', date: '2025-11-15', description: 'Asisitir' },
  { id: '2', title: 'Ir a una fiesta', date: '2025-12-10', description: 'Comprar regalo' }
];

export default function HomeEvents(): JSX.Element {
  const navigation = useNavigation<HomeNavProp>();
  const [events, setEvents] = useState(sample);

  return (
    <ImageBackground
      source={require('../../assets/aggg.gif')}
      style={{ flex: 1 }}
      resizeMode="cover"
      imageStyle={{ transform: [{ translateY: 28 }], opacity: 0.98 }}
    >
      <View style={theme.globalStyles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.header}>Agenda personal</Text>
        <Text style={styles.subHeader}>Organiza los eventos importantes</Text>
      </View>

      <FlatList
        data={events}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 100 }}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('EventDetail', { event: item })}
            activeOpacity={0.8}
          >
            <View style={styles.cardLeft}>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardDescription} numberOfLines={2}>{item.description}</Text>
            </View>
            <View style={styles.cardRight}>
              <Text style={styles.cardDate}>{item.date}</Text>
            </View>
          </TouchableOpacity>
        )}
        ListEmptyComponent={<Text style={styles.empty}>No tienes eventos. Agrega uno plis.</Text>}
      />

      <TouchableOpacity
        style={styles.addButton}
        onPress={() => navigation.navigate('AddEvent', { onAdd: (ev: any) => setEvents((s) => [ev, ...s]) })}
        activeOpacity={0.9}
      >
        <Text style={styles.addButtonText}>Agregar</Text>
      </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}
const styles = StyleSheet.create({
  headerRow: { marginBottom: 10 },
  header: { fontSize: 28, fontWeight: '600', color: theme.colors.olive },
  subHeader: { color: theme.colors.muted, marginTop: 6 },
  card: { ...theme.globalStyles.card, borderLeftWidth: 6, borderLeftColor: theme.colors.olive },
  cardLeft: { flex: 1 },
  cardRight: { marginLeft: 12, alignItems: 'flex-end' },
  cardTitle: { fontSize: 15, fontWeight: '400', color: theme.colors.text },
  cardDescription: { color: theme.colors.text, marginTop: 6, opacity: 0.85 },
  cardDate: { backgroundColor: theme.colors.olive, color: theme.colors.white, paddingVertical: 6, paddingHorizontal: 10, borderRadius: 10, fontWeight: '700' },
  empty: { textAlign: 'center', color: theme.colors.muted, marginTop: 20 },
  addButton: { position: 'absolute', right: 18, bottom: 24, backgroundColor: 'rgba(106,76,255,0.92)', width: 64, height: 64, borderRadius: 32, justifyContent: 'center', alignItems: 'center', shadowColor: '#000', shadowOpacity: 0.18, shadowRadius: 6, elevation: 6 },
  addButtonText: { color: theme.colors.white, fontSize: 13, fontWeight: '600' }
});
