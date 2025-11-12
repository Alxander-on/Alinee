import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ImageBackground } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation, RouteProp, useRoute } from '@react-navigation/native';
import { RootStackParamList } from '../navigation/AppNavigator';
import theme from '../theme';

type AddNavProp = NativeStackNavigationProp<RootStackParamList, 'AddEvent'>;

export default function AddEvent(): JSX.Element {
  const navigation = useNavigation<AddNavProp>();
  const route = useRoute<RouteProp<RootStackParamList, 'AddEvent'>>();
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [description, setDescription] = useState('');

  const onSave = () => {
    const newEvent = { id: Date.now().toString(), title: title || 'Evento sin título', date: date || new Date().toISOString().slice(0, 10), description };
    if (route.params && typeof route.params === 'object' && 'onAdd' in route.params && typeof route.params.onAdd === 'function') {
      
      route.params.onAdd(newEvent);
    }
    navigation.goBack();
  };

  return (
    <ImageBackground
      source={require('../../assets/aggg.gif')}
      style={{ flex: 1 }}
      resizeMode="cover"
      imageStyle={{ transform: [{ translateY: 28 }], opacity: 0.98 }}
    >
      <View style={theme.globalStyles.container}>
      <Text style={styles.header}>Agregar el evento</Text>

      <Text style={styles.label}>Evento</Text>
      <TextInput style={styles.input} value={title} onChangeText={setTitle} placeholder="Reunión" placeholderTextColor={theme.colors.muted} />

      <Text style={styles.label}>Fecha</Text>
      <TextInput style={styles.input} value={date} onChangeText={setDate} placeholder="2025-11-07" placeholderTextColor={theme.colors.muted} />

      <Text style={styles.label}>Descripción</Text>
      <TextInput style={[styles.input, styles.textArea]} value={description} onChangeText={setDescription} multiline placeholder="Detalles para el evento" placeholderTextColor={theme.colors.muted} />

      <TouchableOpacity style={styles.saveBtn} onPress={onSave} activeOpacity={0.9}>
        <Text style={styles.saveBtnText}>Agregar</Text>
      </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}
const styles = StyleSheet.create({
  header: { fontSize: 20, fontWeight: '800', color: theme.colors.olive, marginBottom: 12 },
  label: { marginTop: 8, marginBottom: 6, color: theme.colors.muted, fontWeight: '700' },
  input: { borderWidth: 0, padding: 12, borderRadius: 10, backgroundColor: 'rgba(230,244,255,0.86)', color: theme.colors.text },
  textArea: { height: 110, textAlignVertical: 'top' },
  saveBtn: { marginTop: 20, backgroundColor: 'rgba(106,76,255,0.92)', paddingVertical: 12, paddingHorizontal: 28, borderRadius: 999, alignItems: 'center', alignSelf: 'center' },
  saveBtnText: { color: theme.colors.white, fontWeight: '800', fontSize: 15 }
});
