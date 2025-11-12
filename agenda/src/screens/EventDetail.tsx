import React from 'react';
import { View, Text, StyleSheet, ImageBackground } from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import { RootStackParamList } from '../navigation/AppNavigator';
import theme from '../theme';

export default function EventDetail(): JSX.Element {
  const route = useRoute<RouteProp<RootStackParamList, 'EventDetail'>>();
  const { event } = route.params || { event: null };

  if (!event) {
    return (
      <ImageBackground source={require('../../assets/aggg.gif')} style={{ flex: 1 }} resizeMode="cover">
        <View style={theme.globalStyles.container}>
          <Text style={{ color: theme.colors.muted }}>No hay datos del evento</Text>
        </View>
      </ImageBackground>
    );
  }

  return (
    <ImageBackground
      source={require('../../assets/aggg.gif')}
      style={{ flex: 1 }}
      resizeMode="cover"
      imageStyle={{ transform: [{ translateY: 28 }], opacity: 0.98 }}
    >
      <View style={theme.globalStyles.container}>
        <View style={styles.card}>
          <Text style={styles.title}>{event.title}</Text>
          <Text style={styles.date}>{event.date}</Text>
          <View style={styles.separator} />
          <Text style={styles.description}>{event.description}</Text>
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: theme.colors.mist, padding: 18, borderRadius: 12, shadowColor: '#000', shadowOpacity: 0.12, shadowRadius: 10, elevation: 4 },
  title: { fontSize: 20, fontWeight: '900', marginBottom: 6, color: theme.colors.olive },
  date: { color: theme.colors.muted, marginBottom: 10 },
  separator: { height: 1, backgroundColor: theme.colors.text, opacity: 0.06, marginVertical: 8 },
  description: { color: theme.colors.text, lineHeight: 22 }
});
