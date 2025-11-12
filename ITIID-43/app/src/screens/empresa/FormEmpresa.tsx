import React, { useEffect } from 'react';
import { View, Text, TextInput, ScrollView, Image, ActivityIndicator, Alert } from 'react-native';
import { StackScreenProps } from '@react-navigation/stack';
import { RootStackParams } from '../../navigator/EmpresaNavigator';
import { useEmpresaForm, FormData } from '../../hooks/useEmpresaForm';
import { BtnTouch } from '../../components/BtnTouch';
import { appTheme } from '../../themes/appTheme';

interface Props extends StackScreenProps<RootStackParams, 'FormEmpresa'> {}

export const FormEmpresa = ({ navigation, route }: Props) => {
    const { state, handleInputChange, handleSubmit, handleDelete, pickImage } = useEmpresaForm();

    useEffect(() => {
        if (route.params) {
            console.log('Cargando datos de empresa:', route.params);
            const empresa = route.params as Partial<FormData>;
            if (empresa.id_empresa !== undefined) handleInputChange('id_empresa', empresa.id_empresa as number);
            if (empresa.razonsocial !== undefined) handleInputChange('razonsocial', empresa.razonsocial as string);
            if (empresa.rfc !== undefined) handleInputChange('rfc', empresa.rfc as string);
            if (empresa.fecha !== undefined) handleInputChange('fecha', empresa.fecha as string);
            if (empresa.representante !== undefined) handleInputChange('representante', empresa.representante as string);
            if (empresa.curp !== undefined) handleInputChange('curp', empresa.curp as string);
            if (empresa.domicilio !== undefined) handleInputChange('domicilio', empresa.domicilio as string);
            if (empresa.telefono !== undefined) handleInputChange('telefono', empresa.telefono as string);
            if (empresa.correo !== undefined) handleInputChange('correo', empresa.correo as string);
            if (empresa.actividad !== undefined) handleInputChange('actividad', empresa.actividad as string);
            if (empresa.capital !== undefined) handleInputChange('capital', empresa.capital as string);
            if (empresa.nempleados !== undefined) handleInputChange('nempleados', empresa.nempleados as string);
            if (empresa.banco !== undefined) handleInputChange('banco', empresa.banco as string);
            if (empresa.sitio !== undefined) handleInputChange('sitio', empresa.sitio as string);
            if (empresa.regimen !== undefined) handleInputChange('regimen', empresa.regimen as string);
            if (empresa.notario !== undefined) handleInputChange('notario', empresa.notario as string);
            if (empresa.imagen !== undefined) handleInputChange('imagen', empresa.imagen as string);
        }
    }, [route.params]);

    return (
        <ScrollView style={{ backgroundColor: '#eaf2ff' }}>
            <View
                style={[
                    appTheme.empresaContainer,
                    {
                        padding: 18,
                        backgroundColor: '#eaf2ff',
                    },
                ]}
            >
                <View
                    style={[
                        appTheme.empresaHeader,
                        {
                            backgroundColor: '#1e3a8a',
                            borderRadius: 12,
                            paddingVertical: 14,
                            marginBottom: 15,
                            shadowColor: '#000',
                            shadowOffset: { width: 0, height: 3 },
                            shadowOpacity: 0.25,
                            shadowRadius: 4,
                            elevation: 5,
                        },
                    ]}
                >
                    <Text
                        style={[
                            appTheme.empresaHeaderText,
                            {
                                color: '#f0f9ff',
                                fontSize: 22,
                                fontWeight: '800',
                                letterSpacing: 0.5,
                            },
                        ]}
                    >
                        Formulario de Empresa
                    </Text>
                </View>

                <View
                    style={{
                        alignItems: 'center',
                        marginVertical: 15,
                        backgroundColor: '#ffffff',
                        padding: 15,
                        borderRadius: 12,
                        borderWidth: 1,
                        borderColor: 'rgba(59,130,246,0.25)',
                        shadowColor: '#1e3a8a',
                        shadowOffset: { width: 0, height: 4 },
                        shadowOpacity: 0.15,
                        shadowRadius: 4,
                        elevation: 3,
                    }}
                >
                    {state.imagen ? (
                        <Image
                            source={{ uri: `data:image/jpeg;base64,${state.imagen}` }}
                            style={{
                                width: 200,
                                height: 200,
                                borderRadius: 10,
                                borderWidth: 2,
                                borderColor: '#2563eb',
                            }}
                        />
                    ) : (
                        <View
                            style={{
                                width: 200,
                                height: 200,
                                backgroundColor: '#dbeafe',
                                justifyContent: 'center',
                                alignItems: 'center',
                                borderRadius: 10,
                                borderWidth: 1,
                                borderColor: '#93c5fd',
                            }}
                        >
                            <Text style={{ color: '#1e3a8a', fontWeight: '600' }}>No hay imagen</Text>
                        </View>
                    )}
                    <BtnTouch titulo="Seleccionar Imagen" color="#2563eb" action={pickImage} />
                </View>

                {state.id_empresa !== 0 && (
                    <BtnTouch titulo="Borrar Empresa" color="#ef4444" action={async () => {
                        const ok = await handleDelete();
                        if (ok) navigation.popToTop();
                    }} />
                )}

                <View>
                    {[
                        { label: 'Razón Social', field: 'razonsocial' },
                        { label: 'RFC', field: 'rfc' },
                        { label: 'Fecha', field: 'fecha' },
                        { label: 'Representante', field: 'representante' },
                        { label: 'CURP', field: 'curp' },
                        { label: 'Domicilio', field: 'domicilio' },
                        { label: 'Teléfono', field: 'telefono' },
                        { label: 'Correo', field: 'correo' },
                        { label: 'Actividad', field: 'actividad' },
                        { label: 'Capital', field: 'capital' },
                        { label: 'Número de Empleados', field: 'nempleados' },
                        { label: 'Banco', field: 'banco' },
                        { label: 'Sitio Web', field: 'sitio' },
                        { label: 'Régimen', field: 'regimen' },
                        { label: 'Notario', field: 'notario' },
                    ].map(({ label, field }) => (
                        <View key={field} style={{ marginBottom: 8 }}>
                            <Text
                                style={{
                                    ...appTheme.title,
                                    fontSize: 17,
                                    fontWeight: '700',
                                    color: '#1e40af',
                                    marginHorizontal: 6,
                                    marginTop: 6,
                                }}
                            >
                                {label}
                            </Text>
                            <TextInput
                                style={[
                                    appTheme.empresaInput,
                                    {
                                        backgroundColor: '#ffffff',
                                        borderWidth: 1,
                                        borderColor: '#93c5fd',
                                        borderRadius: 10,
                                        padding: 10,
                                        color: '#1e3a8a',
                                        shadowColor: '#2563eb',
                                        shadowOffset: { width: 0, height: 2 },
                                        shadowOpacity: 0.1,
                                        shadowRadius: 3,
                                        elevation: 2,
                                    },
                                ]}
                                placeholder={`Ingrese ${label.toLowerCase()}`}
                                placeholderTextColor="#94a3b8"
                                value={String(state[field as keyof FormData])}
                                onChangeText={(value) => handleInputChange(field as keyof FormData, value)}
                            />
                        </View>
                    ))}

                    <View style={{ marginTop: 15 }}>
                        <BtnTouch titulo="Guardar empresa" color="#2563eb" action={async () => {
                            try {
                                console.log('Iniciando guardado de empresa...');
                                const success = await handleSubmit();
                                if (success) navigation.popToTop();
                            } catch (error) {
                                console.error('Error al guardar:', error);
                                Alert.alert('Error', 'No se pudo guardar la empresa');
                            }
                        }} />
                    </View>

                    <BtnTouch titulo="Regresar" color="#3b82f6" action={() => navigation.popToTop()} />
                </View>
            </View>
        </ScrollView>
    );
};
