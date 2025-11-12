import React, { useEffect } from 'react';
import { View, Text, TextInput, ScrollView, Image, Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { appTheme } from '../../themes/appTheme';
import { BtnTouch } from '../../components/BtnTouch';
import { useDatosRandomApi } from '../../hooks/useDatosRandomApi';

export const FormDatosRandom = ({ navigation, route }: any) => {
  const { create, update, remove } = useDatosRandomApi();
  const [id, setId] = React.useState(0);
  const [telefono, setTelefono] = React.useState('');
  const [etiqueta, setEtiqueta] = React.useState('');
  const [codigo_seguridad, setCodigoSeguridad] = React.useState('');
  const [edad, setEdad] = React.useState('');
  const [imagen_1, setImagen1] = React.useState('');
  const [imagen_2, setImagen2] = React.useState('');
  const [imagen_3, setImagen3] = React.useState('');

  useEffect(() => {
    if (route.params) {
      const p = route.params as any;
      setId(p.id || 0);
      setTelefono(p.telefono || '');
      setEtiqueta(p.etiqueta || '');
      setCodigoSeguridad(p.codigo_seguridad || '');
      setEdad(p.edad ? String(p.edad) : '');
      setImagen1(p.imagen_1 || '');
      setImagen2(p.imagen_2 || '');
      setImagen3(p.imagen_3 || '');
    }
  }, [route.params]);

  const pick = async (setter: (s: string) => void) => {
    const r = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!r.granted) return Alert.alert('Permisos necesarios');
    const res = await ImagePicker.launchImageLibraryAsync({ base64: true, quality: 0.7, allowsEditing: true });
    if (res.canceled) return;
    setter(res.assets[0].base64 || '');
  };

  const onSave = async () => {
    const payload: any = { telefono, etiqueta, codigo_seguridad, edad: edad ? Number(edad) : undefined, imagen_1, imagen_2, imagen_3 };
    if (!id || id === 0) {
      const r = await create(payload);
      if (r) {
        Alert.alert('Éxito', 'Creado');
        navigation.popToTop();
      }
    } else {
      const r = await update(id, payload);
      if (r) {
        Alert.alert('Éxito', 'Actualizado');
        navigation.popToTop();
      }
    }
  };

  const onDelete = async () => {
    const ok = await remove(id);
    if (ok) {
      Alert.alert('Éxito', 'Eliminado');
      navigation.popToTop();
    }
  };

  return (
    <ScrollView style={{ backgroundColor: '#e0f2fe' }}>
      <View style={{
        ...appTheme.datosContainer,
        backgroundColor: '#f0f9ff',
        padding: 20,
        borderRadius: 16,
        margin: 10,
        shadowColor: '#1e3a8a',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 6,
      }}>
        <View style={{
          ...appTheme.datosHeader,
          backgroundColor: '#1e40af',
          padding: 12,
          borderRadius: 12,
          marginBottom: 16,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 3 },
          shadowOpacity: 0.3,
          shadowRadius: 5,
        }}>
          <Text style={{
            ...appTheme.datosHeaderText,
            color: '#f0f9ff',
            fontSize: 22,
            fontWeight: '900',
            textAlign: 'center',
            letterSpacing: 0.6,
          }}>
            Formulario DatosRandom
          </Text>
        </View>

        <View>
          {[{ label: 'Teléfono', value: telefono, onChange: (v: string) => setTelefono(v) },
            { label: 'Etiqueta', value: etiqueta, onChange: (v: string) => setEtiqueta(v) },
            { label: 'Código Seguridad', value: codigo_seguridad, onChange: (v: string) => setCodigoSeguridad(v) },
            { label: 'Edad', value: edad, onChange: (v: string) => setEdad(v) }].map(({ label, value, onChange }) => (
            <View key={label} style={{ marginBottom: 12 }}>
              <Text style={{ color: '#1e3a8a', fontWeight: '700', marginBottom: 6, fontSize: 15 }}>
                {label}
              </Text>
              <TextInput
                style={{
                  ...appTheme.datosInput,
                  backgroundColor: '#dbeafe',
                  borderColor: '#93c5fd',
                  borderWidth: 1.3,
                  borderRadius: 10,
                  padding: 10,
                  fontSize: 15,
                  color: '#0f172a',
                }}
                value={String(value)}
                onChangeText={onChange}
                placeholder={`Ingrese ${label}`}
                placeholderTextColor="#64748b"
              />
            </View>
          ))}

          <View style={{ marginTop: 10 }}>
            <Text style={{ ...appTheme.datosHeaderText, fontSize: 16, color: '#1e3a8a', fontWeight: '700' }}>Imagen 1</Text>
            {imagen_1 ? <Image source={{ uri: `data:image/jpeg;base64,${imagen_1}` }} style={{ width: 180, height: 120, borderRadius: 12, marginTop: 6 }} /> : null}
            <BtnTouch titulo="Seleccionar Imagen 1" color="#2563eb" action={() => pick(setImagen1)} />

            <Text style={{ ...appTheme.datosHeaderText, fontSize: 16, marginTop: 8, color: '#1e3a8a', fontWeight: '700' }}>Imagen 2</Text>
            {imagen_2 ? <Image source={{ uri: `data:image/jpeg;base64,${imagen_2}` }} style={{ width: 180, height: 120, borderRadius: 12, marginTop: 6 }} /> : null}
            <BtnTouch titulo="Seleccionar Imagen 2" color="#2563eb" action={() => pick(setImagen2)} />

            <Text style={{ ...appTheme.datosHeaderText, fontSize: 16, marginTop: 8, color: '#1e3a8a', fontWeight: '700' }}>Imagen 3</Text>
            {imagen_3 ? <Image source={{ uri: `data:image/jpeg;base64,${imagen_3}` }} style={{ width: 180, height: 120, borderRadius: 12, marginTop: 6 }} /> : null}
            <BtnTouch titulo="Seleccionar Imagen 3" color="#2563eb" action={() => pick(setImagen3)} />
          </View>

          <View style={{ marginTop: 16 }}>
            <BtnTouch titulo="Guardar" color="#1e40af" action={onSave} />
            {id !== 0 && <BtnTouch titulo="Eliminar" color="#dc2626" action={onDelete} />}
            <BtnTouch titulo="Regresar" color="#475569" action={() => navigation.popToTop()} />
          </View>
        </View>
      </View>
    </ScrollView>
  );
};
