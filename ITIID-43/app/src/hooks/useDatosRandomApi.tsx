import { pandoraApi } from '../api/pandoraApi';
import { useState, useEffect } from 'react';
import { Alert } from 'react-native';

export interface DatosRandomForm {
  id?: number;
  telefono?: string;
  etiqueta?: string;
  codigo_seguridad?: string;
  edad?: number;
  imagen_1?: string;
  imagen_2?: string;
  imagen_3?: string;
}

export const useDatosRandomApi = () => {
  const [items, setItems] = useState<DatosRandomForm[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    load();
  }, []);

  const getAll = async () => {
    try {
      const res = await pandoraApi.get('/datosrandom');
      return res.data;
    } catch (error: any) {
      console.error('Error getAll datosrandom', error.message || error);
      Alert.alert('Error', 'No se pudieron cargar los datos');
      return [];
    }
  };

  const create = async (payload: DatosRandomForm) => {
    try {
      const p = { ...payload } as any;
      console.log('📨 Payload datosrandom:', p);
      const res = await pandoraApi.post('/datosrandom', p);
      await load();
      return res.data;
    } catch (error: any) {
      console.error('Error create datosrandom', error.response || error.message);
      Alert.alert('Error', 'No se pudo crear');
      return null;
    }
  };

  const update = async (id: number, payload: DatosRandomForm) => {
    try {
      const res = await pandoraApi.patch(`/datosrandom/${id}`, payload);
      await load();
      return res.data;
    } catch (error: any) {
      console.error('Error update datosrandom', error.response || error.message);
      Alert.alert('Error', 'No se pudo actualizar');
      return null;
    }
  };

  const remove = async (id: number) => {
    try {
      const res = await pandoraApi.delete(`/datosrandom/${id}`);
      await load();
      return res.status === 200 || res.status === 204;
    } catch (error: any) {
      console.error('Error delete datosrandom', error.response || error.message);
      Alert.alert('Error', 'No se pudo eliminar');
      return false;
    }
  };

  const load = async () => {
    setIsLoading(true);
    const data = await getAll();
    setItems(data);
    setIsLoading(false);
  };

  return { items, isLoading, load, create, update, remove };
};
