import { useReducer } from "react";
import { useEmpresaApi } from "./useEmpresaApi";
import { Alert } from "react-native";
import * as ImagePicker from 'expo-image-picker';
import { Platform } from 'react-native';

export interface FormData{
    id_empresa:   number;
    razonsocial:     string;
    rfc:    string;
    fecha:      string;
    representante: string;
    curp:     string;
    domicilio:    string;
    telefono:      string;
    correo:     string;
    actividad:    string;
    capital:      string;
    nempleados:     string;
    banco:    string;
    sitio:      string;
    regimen:     string;
    notario:    string;
    imagen:      string;
    
}

export interface UseEmpresaForm{
    state:              FormData;
    handleInputChange:  ( fieldName: keyof FormData, value: string | number ) => void;
    handleSubmit:       () => Promise<boolean>;
    handleDelete:       () => Promise<boolean>;
    pickImage:          () => Promise<void>;
}

export const useEmpresaForm = (): UseEmpresaForm => {

    const { createEmpresa, updateEmpresa, deleteEmpresa  } = useEmpresaApi();

    const initialForm: FormData = {
            id_empresa: 0,
            razonsocial: "Nueva Empresa",
            rfc: "XAXX010101000",
            fecha: new Date().toISOString().split('T')[0],
            representante: "Representante Legal",
            curp: "XEXX010101HNEXXXA4",
            domicilio: "Domicilio Conocido",
            telefono: "9999999999",
            correo: "empresa@ejemplo.com",
            actividad: "Actividad Empresarial",
            capital: "10000",
            nempleados: "1",
            banco: "Banco Principal",
            sitio: "www.empresa.com",
            regimen: "Régimen General",
            notario: "Notario Público",
            imagen: ""
    }

    type Action = { type: "handleInputChange", payload: { fieldName: keyof FormData, value: string | number } };

    const formReducer = ( state: FormData, action: Action ) => {
        switch( action.type ){
            case "handleInputChange":
                return {
                    ...state,
                    [action.payload.fieldName] : action.payload.value
                }
                default:
             return state; 
        }
    }

    const [ state, dispatch ] = useReducer(formReducer, initialForm);

    const handleInputChange = ( fieldName: keyof FormData, value: string | number ) => {
        dispatch({ type: "handleInputChange", payload: { fieldName, value } });
    }

    const validateForm = () => {
        const errors: string[] = [];
        
        if (!state.razonsocial?.trim()) 
            errors.push('La razón social es requerida');
        
        if (!state.rfc?.trim() || !/^[A-Z&Ñ]{3,4}[0-9]{6}[A-Z0-9]{3}$/.test(state.rfc.trim()))
            errors.push('El RFC debe tener un formato válido');
        
        if (!state.representante?.trim())
            errors.push('El representante legal es requerido');
            
        if (!state.curp?.trim() || !/^[A-Z]{4}[0-9]{6}[HM][A-Z]{5}[0-9A-Z]{2}$/.test(state.curp.trim()))
            errors.push('La CURP debe tener un formato válido');
            
        if (!state.correo?.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.correo.trim()))
            errors.push('El correo electrónico debe tener un formato válido');
            
        if (!state.telefono?.trim() || !/^\d{10}$/.test(state.telefono.trim()))
            errors.push('El teléfono debe tener 10 dígitos');
            
        if (isNaN(Number(state.capital)) || Number(state.capital) < 0)
            errors.push('El capital debe ser un número positivo');
            
        if (isNaN(Number(state.nempleados)) || Number(state.nempleados) < 1)
            errors.push('El número de empleados debe ser mayor a 0');
        
        return errors;
    };

    const handleSubmit = async () => {
        try {
            console.log('Validando formulario...');
            const errors = validateForm();
            
            if (errors.length > 0) {
                Alert.alert('Error de validación', errors.join('\n'));
                return false;
            }

            console.log('Iniciando handleSubmit con estado:', state);

            const empresaData = {
                ...state,
                id_empresa: Number(state.id_empresa) || 0,
                capital: String(state.capital || '0'),
                nempleados: String(state.nempleados || '0'),
                fecha: state.fecha || new Date().toISOString().split('T')[0],
                razonsocial: state.razonsocial.trim(),
                rfc: state.rfc.trim().toUpperCase(),
                correo: state.correo.trim().toLowerCase(),
                telefono: state.telefono.trim(),
                curp: state.curp.trim().toUpperCase()
            };

            console.log('Datos preparados para enviar:', empresaData);

            let response;
            if (state.id_empresa === 0) {
                console.log('Intentando crear nueva empresa...');
                response = await createEmpresa(empresaData);
                console.log('Respuesta createEmpresa:', response);
                if (response) {
                    Alert.alert('Éxito', 'Empresa creada correctamente');
                } else {
                    Alert.alert('Error', 'No se pudo crear la empresa. Revisa los datos o la conexión.');
                    return false;
                }
            } else {
                console.log('Intentando actualizar empresa existente...');
                response = await updateEmpresa(empresaData);
                console.log('Respuesta updateEmpresa:', response);
                if (response) {
                    Alert.alert('Éxito', 'Empresa actualizada correctamente');
                } else {
                    Alert.alert('Error', 'No se pudo actualizar la empresa. Revisa los datos o la conexión.');
                    return false;
                }
            }

            return true;

        } catch (error: any) {
            console.error('Error en handleSubmit:', {
                message: error.message,
                response: error.response?.data,
                status: error.response?.status
            });
            Alert.alert('Error', 'No se pudo completar la operación. Revisa la conexión con el servidor.');
            return false;
        }
    };

    const handleDelete = async () => {
        try {
            const res = await deleteEmpresa(state.id_empresa);
            if (res) {
                Alert.alert('Éxito', 'Empresa eliminada correctamente');
                return true;
            } else {
                Alert.alert('Error', 'No se pudo eliminar la empresa');
                return false;
            }
        } catch (error) {
            console.error('Error en handleDelete:', error);
            Alert.alert('Error', 'Ocurrió un error al eliminar la empresa');
            return false;
        }
    };

    const pickImage = async () => {
        const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
        
        if (!permissionResult.granted) {
            alert('Se necesitan permisos para acceder a la galería');
            return;
        }

        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [4, 3],
            quality: 1,
            base64: true
        });

        if (!result.canceled) {
            handleInputChange('imagen', result.assets[0].base64 || '');
        }
    };

    return { state, handleInputChange, handleSubmit, handleDelete, pickImage };

}