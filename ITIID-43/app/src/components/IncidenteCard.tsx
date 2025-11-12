import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

interface Props {
  incidente: any;
  onPress?: () => void;
}

export const IncidenteCard: React.FC<Props> = ({ incidente, onPress }) => {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.85} style={styles.card}>
      <Text style={styles.title}>{incidente.titulo}</Text>
      <Text style={styles.subtitle}>Prioridad: {incidente.prioridad}</Text>
      <Text style={styles.subtitle}>Estado: {incidente.estado}</Text>
      <Text style={styles.subtitle}>Asignado a: {incidente.asignado_a}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#1e3a8a',
    padding: 18,
    marginVertical: 10,
    marginHorizontal: 14,
    borderRadius: 16,
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 6,
    elevation: 8,
    borderWidth: 1,
    borderColor: 'rgba(147,197,253,0.25)',
  },
  title: {
    color: '#f8fafc',
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: 0.5,
    marginBottom: 8,
    textShadowColor: 'rgba(0,0,0,0.25)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  subtitle: {
    color: '#dbeafe',
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 5,
  },
});
