import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { EmpresaResponse } from '../interfaces/empresaInterfaces';

interface Props {
  empresa: EmpresaResponse;
  onPress?: () => void;
}

export const EmpresaCard: React.FC<Props> = ({ empresa, onPress }) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={styles.cardContainer}
      activeOpacity={0.85}
    >
      <Text style={styles.title}>{empresa.razonsocial}</Text>
      <View style={styles.separator} />
      <Text style={styles.subtitle}>RFC: <Text style={styles.value}>{empresa.rfc}</Text></Text>
      <Text style={styles.subtitle}>Fecha: <Text style={styles.value}>{empresa.fecha}</Text></Text>
      <Text style={styles.subtitle}>Representante: <Text style={styles.value}>{empresa.representante}</Text></Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: 'rgba(30, 58, 138, 0.85)', // azul translúcido
    padding: 18,
    marginVertical: 10,
    marginHorizontal: 16,
    borderRadius: 16,
    elevation: 6,
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 6,
    borderWidth: 1,
    borderColor: 'rgba(147, 197, 253, 0.3)',
    backdropFilter: 'blur(10px)', // efecto glass si lo usas en web
  },
  title: {
    fontSize: 20,
    fontWeight: '800',
    color: '#f9fafb',
    textShadowColor: 'rgba(0,0,0,0.3)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 4,
    marginBottom: 6,
  },
  separator: {
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.2)',
    marginVertical: 8,
  },
  subtitle: {
    fontSize: 15,
    color: '#cbd5e1',
    marginBottom: 6,
  },
  value: {
    color: '#e0f2fe',
    fontWeight: '600',
  },
});
