import React, { useEffect, useState } from 'react';
import { View, FlatList, RefreshControl, ActivityIndicator, Text } from 'react-native';
import { StackScreenProps } from '@react-navigation/stack';
import { RootStackParams } from '../../navigator/EmpresaNavigator';
import { useEmpresaApi } from '../../hooks/useEmpresaApi';
import { EmpresaCard } from '../../components/EmpresaCard';
import { Fab } from '../../components/Fab';
import { appTheme } from '../../themes/appTheme';

interface Props extends StackScreenProps<RootStackParams, 'HomeEmpresa'> {}

export const HomeEmpresa = ({ navigation }: Props) => {
    const { loadEmpresas, empresas, isLoading } = useEmpresaApi();
    const [refreshing, setRefreshing] = useState(false);

    useEffect(() => {
        const unsubscribe = navigation.addListener('focus', () => {
            loadEmpresas();
        });

        return unsubscribe;
    }, [navigation]);

    useEffect(() => {
        console.log('Empresas actualizadas. Count =', empresas.length);
    }, [empresas]);

    const onRefresh = async () => {
        setRefreshing(true);
        await loadEmpresas();
        setRefreshing(false);
    };

    if (isLoading && !refreshing) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#eaf2f8' }}>
                <ActivityIndicator size="large" color="#0a3d62" />
                <Text style={{ marginTop: 10, color: '#0a3d62', fontSize: 16, fontWeight: '500' }}>Cargando empresas...</Text>
            </View>
        );
    }

    return (
        <View style={[appTheme.empresaContainer, { backgroundColor: '#eaf2f8' }]}>
            <View style={[appTheme.empresaHeader, { backgroundColor: '#0a3d62', paddingVertical: 15, borderBottomWidth: 2, borderColor: '#3c6382' }]}>
                <Text style={[appTheme.empresaHeaderText, { color: 'white', fontSize: 20, fontWeight: '700', textAlign: 'center' }]}>
                    Empresas cargadas: {empresas.length}
                </Text>
            </View>

            <FlatList
                data={empresas}
                keyExtractor={item => item.id_empresa.toString()}
                showsVerticalScrollIndicator={false}
                numColumns={1}
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={onRefresh}
                        colors={['#0a3d62']}
                        tintColor="#0a3d62"
                    />
                }
                contentContainerStyle={{
                    paddingHorizontal: 10,
                    paddingTop: 10,
                    flexGrow: 1
                }}
                ListEmptyComponent={() => (
                    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', marginTop: 50 }}>
                        <Text style={{ fontSize: 18, color: '#3c6382', fontWeight: '500' }}>No hay empresas registradas</Text>
                    </View>
                )}
                renderItem={({ item }) => (
                    <View style={{
                        backgroundColor: 'white',
                        borderRadius: 12,
                        padding: 15,
                        marginVertical: 8,
                        shadowColor: '#000',
                        shadowOffset: { width: 0, height: 3 },
                        shadowOpacity: 0.2,
                        shadowRadius: 4,
                        elevation: 3,
                        borderLeftWidth: 5,
                        borderLeftColor: '#3c6382'
                    }}>
                        <EmpresaCard 
                            empresa={item} 
                            onPress={() => {
                                console.log('🐞 [HomeEmpresa] Navegando a editar empresa id=', item.id_empresa);
                                navigation.navigate('FormEmpresa', {
                                    id_empresa: item.id_empresa,
                                    razonsocial: item.razonsocial,
                                    rfc: item.rfc,
                                    fecha: item.fecha,
                                    representante: item.representante,
                                    curp: item.curp,
                                    domicilio: item.domicilio,
                                    telefono: item.telefono,
                                    correo: item.correo,
                                    actividad: item.actividad,
                                    capital: item.capital,
                                    nempleados: item.nempleados,
                                    banco: item.banco,
                                    sitio: item.sitio,
                                    regimen: item.regimen,
                                    notario: item.notario,
                                    imagen: item.imagen
                                });
                            }}
                        />
                    </View>
                )}
            />

            <Fab
                titulo="+"
                position="button_right"
                action={() => navigation.navigate('FormEmpresa')}
            />
        </View>
    );
};
