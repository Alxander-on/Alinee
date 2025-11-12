import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, Image, ImageBackground, ScrollView, Alert } from 'react-native';
import { StyleSheet } from 'react-native';
import { appTheme } from '../../diseñoapp';
import { BtnTouch } from '../../components/BtnTouch';
import { useEmpresaForm } from '../../hooks/useEmpresaForm';
import { StackScreenProps } from '@react-navigation/stack';
import { RootStackParams } from '../../navegador/empresanav';
import { useImagePicker } from '../../hooks/useimagen';

interface Props extends StackScreenProps<RootStackParams, 'EmpresaScreen'> {}

export const EmpresaScreen = ({ navigation, route }: Props) => {
  const { state, handleSubmit, handleInputChange, handleDelete } = useEmpresaForm();
  const { imagen64, pickImage } = useImagePicker();
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    const empresa = route.params;
    handleInputChange("id_empresa", empresa.id_empresa);
    handleInputChange("razonsocial", empresa.razonsocial);
    handleInputChange("rfc", empresa.rfc);
    handleInputChange("fecha", empresa.fecha);
    handleInputChange("representante", empresa.representante);
    handleInputChange("curp", empresa.curp);
    handleInputChange("domicilio", empresa.domicilio);
    handleInputChange("telefono", empresa.telefono);
    handleInputChange("correo", empresa.correo);
    handleInputChange("actividad", empresa.actividad);
    handleInputChange("capital", empresa.capital);
    handleInputChange("nempleados", empresa.nempleados);
    handleInputChange("banco", empresa.banco);
    handleInputChange("sitio", empresa.sitio);
    handleInputChange("regimen", empresa.regimen);
    handleInputChange("notario", empresa.notario);
    handleInputChange("imagen", empresa.imagen);
  }, [route.params]);

  useEffect(() => {
    imagen64 && handleInputChange("imagen", imagen64);
  }, [imagen64]);


  return (
    <ImageBackground
      source={require("../../assets/fondopedidio.jpg")} 
      style={styles.fondo}
      imageStyle={{ resizeMode: "cover" }}
    >
      <ScrollView contentContainerStyle={{ flexGrow: 1, padding: 10 }}>
        <View style={{ flex: 1 }}>
          <Text style={{ ...appTheme.title, fontSize: 26, fontFamily: "fantasy", marginTop: 30, color:"white"}}>
            Formulario De Registro Social
          </Text>

          <View style={{ flex: 1 }}>
            <Text style={{ ...appTheme.title, fontSize: 18, marginTop: 20 }}>Razon Social</Text>
            <TextInput
              style={appTheme.textInput}
              placeholder='Razon Social'
              placeholderTextColor="#d4dbe3ff"
              value={state.razonsocial}
              onChangeText={(v) => handleInputChange("razonsocial", v)}
            />

            <Text style={{ ...appTheme.title, fontSize: 18, marginTop: 10 }}>RFC</Text>
            <TextInput
              style={appTheme.textInput}
              placeholder='RFC'
              placeholderTextColor="#d4dbe3ff"
              value={state.rfc}
              onChangeText={(v) => handleInputChange("rfc", v)}
            />

            <Text style={{ ...appTheme.title, fontSize: 18, marginTop: 10 }}>FECHA DE CONSITUTUCION</Text>
            <TextInput
              style={appTheme.textInput}
              placeholder='FECHA'
              placeholderTextColor="#d4dbe3ff"
              value={state.fecha}
              onChangeText={(v) => handleInputChange("fecha", v)}
            />

            <Text style={{ ...appTheme.title, fontSize: 18, marginTop: 10 }}>REPRESENTANTE</Text>
            <TextInput
              style={appTheme.textInput}
              placeholder='Representante'
              placeholderTextColor="#d4dbe3ff"
              value={state.representante}
              onChangeText={(v) => handleInputChange("representante", v)}
            />
            
            <Text style={{ ...appTheme.title, fontSize: 18, marginTop: 10 }}>CURP</Text>
            <TextInput
              style={appTheme.textInput}
              placeholder='Curp'
              placeholderTextColor="#d4dbe3ff"
              value={state.curp}
              onChangeText={(v) => handleInputChange("curp", v)}
            />
            
            

            <Text style={{ ...appTheme.title, fontSize: 18, marginTop: 10 }}>DOMCIILIO FISCAL</Text>
            <TextInput
              style={appTheme.textInput}
              placeholder='DOMICILIO FISCAL'
              placeholderTextColor="#d4dbe3ff"
              value={state.domicilio}
              onChangeText={(v) => handleInputChange("domicilio", v)}
            />

            <Text style={{ ...appTheme.title, fontSize: 18, marginTop: 10 }}>TELEFONO</Text>
            <TextInput
              style={appTheme.textInput}
              placeholder='TELEFONO'
              placeholderTextColor="#d4dbe3ff"
              value={state.telefono}
              onChangeText={(v) => handleInputChange("telefono", v)}
            />

            <Text style={{ ...appTheme.title, fontSize: 18, marginTop: 10 }}>CORREO DE CONTACTO</Text>
            <TextInput
              style={appTheme.textInput}
              placeholder='CORREO DE CONTACTO'
              placeholderTextColor="#d4dbe3ff"
              value={state.correo}
              onChangeText={(v) => handleInputChange("correo", v)}
            />
            
            <Text style={{ ...appTheme.title, fontSize: 18, marginTop: 20 }}>ACTIVIDAD ECONOMICA</Text>
            <TextInput
              style={appTheme.textInput}
              placeholder='Actividad economica'
              placeholderTextColor="#d4dbe3ff"
              value={state.actividad}
              onChangeText={(v) => handleInputChange("actividad", v)}
            />

            <Text style={{ ...appTheme.title, fontSize: 18, marginTop: 10 }}>CAPITAL SOCIAL</Text>
            <TextInput
              style={appTheme.textInput}
              placeholder='CAPITAL SOCIAL'
              placeholderTextColor="#d4dbe3ff"
              value={state.capital}
              onChangeText={(v) => handleInputChange("capital", v)}
            />

            <Text style={{ ...appTheme.title, fontSize: 18, marginTop: 10 }}>NUMERO DE EMPLEADOS</Text>
            <TextInput
              style={appTheme.textInput}
              placeholder='NUMERO EMPLEADOS'
              placeholderTextColor="#d4dbe3ff"
              value={state.nempleados}
              onChangeText={(v) => handleInputChange("nempleados", v)}
            />

            <Text style={{ ...appTheme.title, fontSize: 18, marginTop: 10 }}>BANCO PRINCIPAL</Text>
            <TextInput
              style={appTheme.textInput}
              placeholder='BANCO PRINCIPAL'
              placeholderTextColor="#d4dbe3ff"
              value={state.banco}
              onChangeText={(v) => handleInputChange("banco", v)}
            />
            
            <Text style={{ ...appTheme.title, fontSize: 18, marginTop: 10 }}>SITIO WEB</Text>
            <TextInput
              style={appTheme.textInput}
              placeholder='SITIO WEB'
              placeholderTextColor="#d4dbe3ff"
              value={state.sitio}
              onChangeText={(v) => handleInputChange("sitio", v)}
            />

            <Text style={{ ...appTheme.title, fontSize: 18, marginTop: 10 }}>REGIMEN FISCAL</Text>
            <TextInput
              style={appTheme.textInput}
              placeholder='REGIMEN FISCAL'
              placeholderTextColor="#d4dbe3ff"
              value={state.regimen}
              onChangeText={(v) => handleInputChange("regimen", v)}
            />

            <Text style={{ ...appTheme.title, fontSize: 18, marginTop: 10 }}>NOMBRE DEL NOTARIO</Text>
            <TextInput
              style={appTheme.textInput}
              placeholder='NOMBRE DEL NOTARIO'
              placeholderTextColor="#d4dbe3ff"
              value={state.notario}
              onChangeText={(v) => handleInputChange("notario", v)}
            />

            <BtnTouch
              titulo='imagen'
              color='#2f759eff'
              action={pickImage}
            />

            <Image
              style={{
                height: 200,
                width: 200,
                marginTop: 10,
                borderRadius: 20,
                borderWidth: 5,
                borderColor: "#73aae6ff"
              }}
              source={{ uri: state.imagen ? `data:image/jpeg;base64,${state.imagen}` : undefined }}
            />


            <View style={{ paddingVertical: 20 }}>
              <BtnTouch
                titulo={isSaving ? 'Guardando...' : 'Guardar Empresa'}
                color='#089c12ff'
                disabled={isSaving}
                action={async () => {
                    try {
                        setIsSaving(true);
                        console.log('Iniciando guardado. Estado actual:', state);
                        
                        // Validación básica
                        if (!state.razonsocial?.trim() || !state.rfc?.trim() || !state.correo?.trim()) {
                            Alert.alert('Error', 'Todos los campos marcados son obligatorios');
                            return;
                        }

                        const success = await handleSubmit();
                        console.log('Resultado del guardado:', success);
                        
                        if (success) {
                            Alert.alert(
                                'Éxito',
                                'Empresa guardada correctamente',
                                [{
                                    text: 'OK',
                                    onPress: () => {
                                        console.log('Navegando de vuelta...');
                                        navigation.popToTop();
                                    }
                                }]
                            );
                        }
                    } catch (error: any) {
                        console.error('Error al guardar:', error);
                        Alert.alert(
                            'Error',
                            error.response?.data?.message || 'No se pudo guardar la empresa. Intente nuevamente.'
                        );
                    } finally {
                        setIsSaving(false);
                    }
                }}
              />

              {state.id_empresa !== 0 && (
                <BtnTouch
                  titulo='Eliminar Empresa'
                  color='#620808ff'
                  disabled={isSaving}
                  action={() => {
                    Alert.alert(
                      'Confirmar',
                      '¿Está seguro de eliminar esta empresa?',
                      [
                        { text: 'Cancelar', style: 'cancel' },
                        { 
                          text: 'Eliminar', 
                          style: 'destructive',
                          onPress: async () => {
                            try {
                              await handleDelete();
                              navigation.popToTop();
                            } catch (error) {
                              Alert.alert('Error', 'No se pudo eliminar la empresa');
                            }
                          }
                        }
                      ]
                    );
                  }}
                />
              )}

              <BtnTouch
                titulo='Cancelar'
                color='#666666'
                disabled={isSaving}
                action={() => {
                  if (isSaving) return;
                  navigation.popToTop();
                }}
              />
            </View>
          </View>
        </View>
      </ScrollView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  fondo: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
});
