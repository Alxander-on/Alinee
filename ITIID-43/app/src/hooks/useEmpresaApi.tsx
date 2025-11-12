import { pandoraApi } from "../api/pandoraApi";
import { FormData } from "./useEmpresaForm";
import { Alert } from "react-native";
import { useState, useEffect } from 'react';

export interface Empresa extends FormData {}

export const useEmpresaApi = () => {
    const [empresas, setEmpresas] = useState<Empresa[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        loadEmpresas();
    }, []);

  const createEmpresa = async (empresa: FormData) => {
    try {
      console.log('🚀 Iniciando creación de empresa...');
      console.log('📝 Datos recibidos:', JSON.stringify(empresa, null, 2));
      
      // Preparar datos
      const cleanEmpresa: any = {
        ...empresa,
        razonsocial: empresa.razonsocial?.trim(),
        rfc: empresa.rfc?.trim().toUpperCase(),
        fecha: empresa.fecha || new Date().toISOString().split('T')[0],
        capital: String(empresa.capital || '0'),
        nempleados: String(empresa.nempleados || '0'),
        correo: empresa.correo?.trim().toLowerCase(),
        telefono: empresa.telefono?.trim(),
        curp: empresa.curp?.trim().toUpperCase()
      };

      // No enviar id_empresa al crear (evita intentar insertar PK manualmente)
      if (!empresa.id_empresa || Number(empresa.id_empresa) === 0) {
        delete cleanEmpresa.id_empresa;
      } else {
        cleanEmpresa.id_empresa = Number(empresa.id_empresa);
      }

      // No enviar imagen si está vacío (evita payload innecesario)
      if (!empresa.imagen || String(empresa.imagen).trim() === '') {
        delete cleanEmpresa.imagen;
      }

      console.log('🧹 Datos procesados:', JSON.stringify(cleanEmpresa, null, 2));
  console.log('📡 Enviando petición a:', pandoraApi.getUri());
  console.log('📨 Payload final enviado:', JSON.stringify(cleanEmpresa, null, 2));

  const response = await pandoraApi.post("/empresa", cleanEmpresa);
      
      console.log('✅ Respuesta del servidor:', {
        status: response.status,
        data: response.data,
        headers: response.headers
      });
      
      await loadEmpresas();
      return response.data;
    } catch (error: any) {
      console.error('❌ Error al crear empresa:', {
        name: error.name,
        message: error.message,
        code: error.code,
        config: error.config,
        response: {
          status: error.response?.status,
          data: error.response?.data,
          headers: error.response?.headers
        }
      });
      
      const errorMessage = error.response?.data?.message 
        || error.message 
        || "No se pudo crear la empresa";
      
      const details = error.response?.data ? JSON.stringify(error.response.data) : (error.response?.status || 'Error de conexión');
      Alert.alert(
        "Error al crear empresa",
        `${errorMessage}\n\nDetalles: ${details}`
      );
      return null;
    }
  };

  const updateEmpresa = async (empresa: FormData) => {
    try {
      const { data, status } = await pandoraApi.patch(`/empresa/${empresa.id_empresa}`, empresa);
      console.log('✅ updateEmpresa response:', { status, data });
      // refrescar lista después de actualizar
      await loadEmpresas();
      return data;
    } catch (error: any) {
      console.error("Error actualizando empresa:", error.response?.data || error.message);
      Alert.alert("Error", "No se pudo actualizar la empresa");
      return null;
    }
  };

  const deleteEmpresa = async (id_empresa: number) => {
    try {
      const response = await pandoraApi.delete(`/empresa/${id_empresa}`);
      console.log('✅ deleteEmpresa response:', { status: response.status, data: response.data });
      // refrescar lista después de eliminar
      await loadEmpresas();
      // El controlador no devuelve cuerpo; consideramos éxito por el status HTTP
      return response.status === 200 || response.status === 204;
    } catch (error: any) {
      console.error("Error eliminando empresa:", error.response?.data || error.message);
      Alert.alert("Error", "No se pudo eliminar la empresa");
      return false;
    }
  };

  const getEmpresas = async () => {
    try {
      console.log('📡 Intentando obtener empresas...');
      console.log('URL:', `${pandoraApi.defaults.baseURL}/empresa`);
      
      const response = await pandoraApi.get("/empresa");
      
      console.log('✅ Respuesta:', {
        status: response.status,
        statusText: response.statusText,
        data: response.data
      });
      
      return response.data;
    } catch (error: any) {
      console.error('❌ Error al obtener empresas:', {
        message: error.message,
        code: error.code,
        status: error.response?.status,
        data: error.response?.data,
        config: {
          url: error.config?.url,
          method: error.config?.method,
          baseURL: error.config?.baseURL
        }
      });
      
      Alert.alert(
        "Error al obtener empresas",
        `No se pudieron cargar las empresas.\nError: ${error.message}`
      );
      return [];
    }
  };

  const getEmpresaById = async (id_empresa: number) => {
    try {
      const { data } = await pandoraApi.get(`/empresa/${id_empresa}`);
      return data;
    } catch (error: any) {
      console.error("Error obteniendo empresa:", error.response?.data || error.message);
      Alert.alert("Error", "No se pudo obtener la empresa");
      return null;
    }
  };

  const loadEmpresas = async () => {
    try {
      setIsLoading(true);
      const data = await getEmpresas();
      setEmpresas(data);
    } catch (error) {
      console.error('Error cargando empresas:', error);
      Alert.alert('Error', 'No se pudieron cargar las empresas');
    } finally {
      setIsLoading(false);
    }
  };

  return {
    createEmpresa,
    updateEmpresa,
    deleteEmpresa,
    getEmpresas,
    getEmpresaById,
    loadEmpresas,
    empresas,
    isLoading
  };
};
