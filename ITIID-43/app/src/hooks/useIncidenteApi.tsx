import { pandoraApi } from "../api/pandoraApi";
import { Alert } from "react-native";
import { useState, useEffect } from 'react';

export interface IncidenteForm {
  id_incidente?: number;
  titulo: string;
  descripcion: string;
  prioridad: string;
  estado: string;
  asignado_a: string;
  reportado_por: string;
  imagen?: string;
  id_empleado?: string;
  nombre_empleado?: string;
  area?: string;
  supervisor?: string;
  turno?: string;
  fecha_incidente?: string;
  hora_incidente?: string;
  ubicacion?: string;
  tipo_incidente?: string;
  descripcion_hecho?: string;
  lesiones_observadas?: string;
  primeros_auxilios?: string;
  hospital_referencia?: string;
  testigos?: string;
  equipo_seguridad?: string;
  causa_probable?: string;
  medidas_correctivas?: string;
  firma_supervisor?: string;
  firma_testigo?: string;
  firma_empleado?: string;
  fecha_cierre?: string;
  imagen_lugar?: string;
  imagen_equipo?: string;
  imagen_herida?: string;
  croquis?: string;
  informe_medico?: string;
  reporte_supervisor?: string;
}

export const useIncidenteApi = () => {
  const [incidentes, setIncidentes] = useState<IncidenteForm[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadIncidentes();
  }, []);

  const getIncidentes = async () => {
    try {
      const response = await pandoraApi.get('/incidentes');
      console.log('✅ getIncidentes response:', response.status);
      return response.data;
    } catch (error: any) {
      console.error('❌ Error al obtener incidentes:', error.response?.data || error.message);
      Alert.alert('Error', 'No se pudieron cargar los incidentes');
      return [];
    }
  };

  const createIncidente = async (incidente: IncidenteForm) => {
    try {
      const payload: any = { ...incidente };
      if (!incidente.id_incidente || Number(incidente.id_incidente) === 0) delete payload.id_incidente;
      if (!incidente.imagen || String(incidente.imagen).trim() === '') delete payload.imagen;
      console.log('📨 Payload final enviado (incidente):', payload);
      const response = await pandoraApi.post('/incidentes', payload);
      console.log('✅ createIncidente response:', response.status);
      await loadIncidentes();
      return response.data;
    } catch (error: any) {
      console.error('❌ Error creando incidente:', error.response?.data || error.message);
      Alert.alert('Error', 'No se pudo crear el incidente');
      return null;
    }
  };

  const updateIncidente = async (incidente: IncidenteForm) => {
    try {
      const response = await pandoraApi.patch(`/incidentes/${incidente.id_incidente}`, incidente);
      console.log('✅ updateIncidente response:', response.status);
      await loadIncidentes();
      return response.data;
    } catch (error: any) {
      console.error('❌ Error actualizando incidente:', error.response?.data || error.message);
      Alert.alert('Error', 'No se pudo actualizar el incidente');
      return null;
    }
  };

  const deleteIncidente = async (id_incidente: number) => {
    try {
      const res = await pandoraApi.delete(`/incidentes/${id_incidente}`);
      console.log('✅ deleteIncidente response:', res.status);
      await loadIncidentes();
      return res.status === 200 || res.status === 204;
    } catch (error: any) {
      console.error('❌ Error eliminando incidente:', error.response?.data || error.message);
      Alert.alert('Error', 'No se pudo eliminar el incidente');
      return false;
    }
  };

  const loadIncidentes = async () => {
    try {
      setIsLoading(true);
      const data = await getIncidentes();
      setIncidentes(data);
    } catch (error) {
      console.error('Error cargando incidentes:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return {
    createIncidente,
    updateIncidente,
    deleteIncidente,
    getIncidentes,
    loadIncidentes,
    incidentes,
    isLoading
  };
};
