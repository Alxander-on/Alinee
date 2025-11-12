import React, { useEffect } from 'react';
import { View, Text, FlatList, RefreshControl, StyleSheet, ImageBackground } from 'react-native';
import { useNavigation, useIsFocused } from "@react-navigation/native";
import { StackNavigationProp } from '@react-navigation/stack';
import { useEmpresaApi } from '../../hooks/useEmpresaApi';
import { EmpresaResponse } from '../../interfaces/empresainterface';
import { appTheme } from '../../diseñoapp';
import { BtnTouch } from '../../componentes/btntocuh';
import { EmpresaCard } from '../../componentes/cardempresa';
import { RootStackParams } from '../../navegador/empresanav';

type ListaEmpresaScreenProp = StackNavigationProp<RootStackParams, 'ListaEmpresa'>;//arreglar

export const ListaEmpresa = () => {
  const { isLoading, loadEmpresa, listEmpresa } = useEmpresaApi();
  const focused = useIsFocused();
  const navigation = useNavigation<ListaEmpresaScreenProp>();

  const create: EmpresaResponse = {
            id_empresa: 0,
            razonsocial: "",
            rfc: "",
            fecha: "",
            representante: "",
            curp: "",
            domicilio: "",
            telefono: "",
            correo: "",
            actividad: "",
            capital: "",
            nempleados:"",
            banco: "",
            sitio: "",
            regimen: "",
            notario: "",
            imagen: "",
            
  }

  useEffect(() => {
      (!isLoading) && loadEmpresa();
  }, [focused])

  return (
    <ImageBackground
          source={require("../../assets/fondolista3.jpg")} 
          style={styles2.fondo}
          imageStyle={{ resizeMode: "cover" }}
        >
      <View style={styles.container}>
          
          <View style={styles.header}>
              <Text style={{...appTheme.title, marginTop:25, fontSize:28, color:"black"}}>Lista de Empresas</Text>
              <BtnTouch
                  titulo='Crear'
                  color='#319394'
                  action={() => navigation.navigate("EmpresaScreen", create)}
              />
          </View>

          <FlatList
              data={Array.isArray(listEmpresa) ? listEmpresa : Object.values(listEmpresa)}
              keyExtractor={(item) => "#" + item.id_empresa}
              refreshControl={
                  <RefreshControl
                      refreshing={isLoading}
                      onRefresh={loadEmpresa}
                      colors={["pink", "violet", "black"]}
                      progressBackgroundColor="black"
                  />
              }
              showsVerticalScrollIndicator={false}
              numColumns={1}
              renderItem={({ item }) => <EmpresaCard empresa={item} />}//hacer
              contentContainerStyle={{ paddingBottom: 20 }}
          />
      </View>
      </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 15,
    paddingTop: 20,
    //backgroundColor: '#f5f5f5',
    fontSize:20
  },
  header: {
    marginBottom: 15,
  },
});
const styles2 = StyleSheet.create({
    fondo: {
      flex: 1,
      width: '100%',
      height: '100%',
    },
  });