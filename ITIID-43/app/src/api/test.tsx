import { pandoraApi } from './pandoraApi';
import { Alert } from 'react-native';

export const testApiConnection = async () => {
    try {
        // Prueba el endpoint ping
        const pingResponse = await pandoraApi.get('/empresa/ping');
        console.log('Ping response:', pingResponse.data);

        // Prueba crear una empresa de prueba
        const testResponse = await pandoraApi.post('/empresa/test');
        console.log('Test empresa response:', testResponse.data);

        Alert.alert('Éxito', 'Conexión exitosa con el servidor');
        return true;
    } catch (error: any) {
        console.error('Error details:', {
            message: error.message,
            response: error.response?.data,
            status: error.response?.status,
            config: error.config
        });
        
        Alert.alert(
            'Error de conexión',
            `No se pudo conectar con el servidor: ${error.message}\n` +
            `Status: ${error.response?.status}\n` +
            `URL: ${error.config?.url}`
        );
        return false;
    }
};