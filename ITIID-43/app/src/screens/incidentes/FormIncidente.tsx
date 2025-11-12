import React, { useEffect } from 'react';
import { View, Text, TextInput, ScrollView, Image, Alert } from 'react-native';
import { StackScreenProps } from '@react-navigation/stack';
import { IncidenteStackParams } from '../../navigator/IncidenteNavigator';
import { useIncidenteApi } from '../../hooks/useIncidenteApi';
import { BtnTouch } from '../../components/BtnTouch';
import { appTheme } from '../../themes/appTheme';
import * as ImagePicker from 'expo-image-picker';

interface Props extends StackScreenProps<IncidenteStackParams, 'FormIncidente'> {}

export const FormIncidente = ({ navigation, route }: Props) => {
  const { createIncidente, updateIncidente, deleteIncidente } = useIncidenteApi();
  // local simple state
  const [titulo, setTitulo] = React.useState('Nuevo Incidente');
  const [descripcion, setDescripcion] = React.useState('Descripción');
  const [prioridad, setPrioridad] = React.useState('Media');
  const [estado, setEstado] = React.useState('Abierto');
  const [asignado_a, setAsignado] = React.useState('Soporte');
  const [reportado_por, setReportado] = React.useState('Usuario');
  const [imagen, setImagen] = React.useState('');
  const [id_incidente, setId] = React.useState(0);
  // campos adicionales
  const [id_empleado, setIdEmpleado] = React.useState('');
  const [nombre_empleado, setNombreEmpleado] = React.useState('');
  const [area, setArea] = React.useState('');
  const [supervisor, setSupervisor] = React.useState('');
  const [turno, setTurno] = React.useState('');
  const [fecha_incidente, setFechaIncidente] = React.useState('');
  const [hora_incidente, setHoraIncidente] = React.useState('');
  const [ubicacion, setUbicacion] = React.useState('');
  const [tipo_incidente, setTipoIncidente] = React.useState('');
  const [descripcion_hecho, setDescripcionHecho] = React.useState('');
  const [lesiones_observadas, setLesionesObservadas] = React.useState('');
  const [primeros_auxilios, setPrimerosAuxilios] = React.useState('');
  const [hospital_referencia, setHospitalReferencia] = React.useState('');
  const [testigos, setTestigos] = React.useState('');
  const [equipo_seguridad, setEquipoSeguridad] = React.useState('');
  const [causa_probable, setCausaProbable] = React.useState('');
  const [medidas_correctivas, setMedidasCorrectivas] = React.useState('');
  const [firma_supervisor, setFirmaSupervisor] = React.useState('');
  const [firma_testigo, setFirmaTestigo] = React.useState('');
  const [firma_empleado, setFirmaEmpleado] = React.useState('');
  const [fecha_cierre, setFechaCierre] = React.useState('');
  const [imagen_lugar, setImagenLugar] = React.useState('');
  const [imagen_equipo, setImagenEquipo] = React.useState('');
  const [imagen_herida, setImagenHerida] = React.useState('');
  const [croquis, setCroquis] = React.useState('');
  const [informe_medico, setInformeMedico] = React.useState('');
  const [reporte_supervisor, setReporteSupervisor] = React.useState('');

  useEffect(() => {
    if (route.params) {
      const incident = route.params as any;
      setId(incident.id_incidente || 0);
      setTitulo(incident.titulo || '');
      setDescripcion(incident.descripcion || '');
      setPrioridad(incident.prioridad || 'Media');
      setEstado(incident.estado || 'Abierto');
      setAsignado(incident.asignado_a || '');
      setReportado(incident.reportado_por || '');
      setImagen(incident.imagen || '');
      // cargar campos adicionales si vienen
      setIdEmpleado(incident.id_empleado || '');
      setNombreEmpleado(incident.nombre_empleado || '');
      setArea(incident.area || '');
      setSupervisor(incident.supervisor || '');
      setTurno(incident.turno || '');
      setFechaIncidente(incident.fecha_incidente || '');
      setHoraIncidente(incident.hora_incidente || '');
      setUbicacion(incident.ubicacion || '');
      setTipoIncidente(incident.tipo_incidente || '');
      setDescripcionHecho(incident.descripcion_hecho || '');
      setLesionesObservadas(incident.lesiones_observadas || '');
      setPrimerosAuxilios(incident.primeros_auxilios || '');
      setHospitalReferencia(incident.hospital_referencia || '');
      setTestigos(incident.testigos || '');
      setEquipoSeguridad(incident.equipo_seguridad || '');
      setCausaProbable(incident.causa_probable || '');
      setMedidasCorrectivas(incident.medidas_correctivas || '');
      setFirmaSupervisor(incident.firma_supervisor || '');
      setFirmaTestigo(incident.firma_testigo || '');
      setFirmaEmpleado(incident.firma_empleado || '');
      setFechaCierre(incident.fecha_cierre || '');
      setImagenLugar(incident.imagen_lugar || '');
      setImagenEquipo(incident.imagen_equipo || '');
      setImagenHerida(incident.imagen_herida || '');
      setCroquis(incident.croquis || '');
      setInformeMedico(incident.informe_medico || '');
      setReporteSupervisor(incident.reporte_supervisor || '');
    }
  }, [route.params]);

  const pickImage = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permissionResult.granted) return Alert.alert('Se necesitan permisos para acceder a la galería');
    const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ImagePicker.MediaTypeOptions.Images, allowsEditing: true, aspect: [4,3], quality: 1, base64: true });
    if (!result.canceled) return setImagen(result.assets[0].base64 || '');
  };

  const pickImageFor = async (field: string) => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permissionResult.granted) return Alert.alert('Se necesitan permisos para acceder a la galería');
    const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ImagePicker.MediaTypeOptions.Images, allowsEditing: true, aspect: [4,3], quality: 1, base64: true });
    if (result.canceled) return;
    const base64 = result.assets[0].base64 || '';
    switch (field) {
      case 'imagen_lugar': setImagenLugar(base64); break;
      case 'imagen_equipo': setImagenEquipo(base64); break;
      case 'imagen_herida': setImagenHerida(base64); break;
      case 'croquis': setCroquis(base64); break;
      case 'informe_medico': setInformeMedico(base64); break;
      case 'reporte_supervisor': setReporteSupervisor(base64); break;
      default: setImagen(base64); break;
    }
  };

  const onSave = async () => {
    try {
      const payload: any = {
        id_incidente,
        titulo,
        descripcion,
        prioridad,
        estado,
        asignado_a,
        reportado_por,
        imagen,
        id_empleado,
        nombre_empleado,
        area,
        supervisor,
        turno,
        fecha_incidente,
        hora_incidente,
        ubicacion,
        tipo_incidente,
        descripcion_hecho,
        lesiones_observadas,
        primeros_auxilios,
        hospital_referencia,
        testigos,
        equipo_seguridad,
        causa_probable,
        medidas_correctivas,
        firma_supervisor,
        firma_testigo,
        firma_empleado,
        fecha_cierre,
        imagen_lugar,
        imagen_equipo,
        imagen_herida,
        croquis,
        informe_medico,
        reporte_supervisor
      };
      console.log('📨 Payload incidente (from form):', payload);
      let res;
      if (!id_incidente || id_incidente === 0) {
        res = await createIncidente(payload);
        if (res) Alert.alert('Éxito', 'Incidente creado');
      } else {
        res = await updateIncidente(payload);
        if (res) Alert.alert('Éxito', 'Incidente actualizado');
      }
      if (res) navigation.popToTop();
    } catch (error) {
      console.error('Error guardando incidente:', error);
      Alert.alert('Error', 'No se pudo guardar el incidente');
    }
  };

  const onDelete = async () => {
    try {
      const ok = await deleteIncidente(id_incidente);
      if (ok) {
        Alert.alert('Éxito', 'Incidente eliminado');
        navigation.popToTop();
      }
    } catch (error) {
      console.error('Error eliminando incidente:', error);
      Alert.alert('Error', 'No se pudo eliminar el incidente');
    }
  };

  return (
    <ScrollView>
      <View style={appTheme.incidenteContainer}>
        <View style={appTheme.incidenteHeader}>
          <Text style={appTheme.incidenteHeaderText}>Formulario de Incidente</Text>
        </View>

        <View style={{ alignItems: 'center', marginVertical: 12 }}>
          {imagen ? (
            <Image source={{ uri: `data:image/jpeg;base64,${imagen}` }} style={{ width: 200, height: 200, borderRadius: 8 }} />
          ) : (
            <View style={{ width: 200, height: 200, backgroundColor: '#f0f0f0', justifyContent: 'center', alignItems: 'center', borderRadius: 8 }}>
              <Text>No hay imagen</Text>
            </View>
          )}
          <BtnTouch titulo="Seleccionar Imagen" color="blue" action={pickImage} />
        </View>

        {id_incidente !== 0 && <BtnTouch titulo="Borrar Incidente" color="red" action={onDelete} />}

  <View>
          {[
            { label: 'ID Empleado', value: id_empleado, onChange: (v: string) => setIdEmpleado(v) },
            { label: 'Nombre', value: nombre_empleado, onChange: (v: string) => setNombreEmpleado(v) },
            { label: 'Área', value: area, onChange: (v: string) => setArea(v) },
            { label: 'Supervisor', value: supervisor, onChange: (v: string) => setSupervisor(v) },
            { label: 'Turno', value: turno, onChange: (v: string) => setTurno(v) },
            { label: 'Fecha del Incidente', value: fecha_incidente, onChange: (v: string) => setFechaIncidente(v) },
            { label: 'Hora del Incidente', value: hora_incidente, onChange: (v: string) => setHoraIncidente(v) },
            { label: 'Ubicación', value: ubicacion, onChange: (v: string) => setUbicacion(v) },
            { label: 'Tipo de Incidente', value: tipo_incidente, onChange: (v: string) => setTipoIncidente(v) },
            { label: 'Título', value: titulo, onChange: (v: string) => setTitulo(v) },
            { label: 'Descripción', value: descripcion, onChange: (v: string) => setDescripcion(v) },
            { label: 'Descripción del Hecho', value: descripcion_hecho, onChange: (v: string) => setDescripcionHecho(v) },
            { label: 'Lesiones Observadas', value: lesiones_observadas, onChange: (v: string) => setLesionesObservadas(v) },
            { label: 'Primeros Auxilios Aplicados', value: primeros_auxilios, onChange: (v: string) => setPrimerosAuxilios(v) },
            { label: 'Hospital de Referencia', value: hospital_referencia, onChange: (v: string) => setHospitalReferencia(v) },
            { label: 'Testigos', value: testigos, onChange: (v: string) => setTestigos(v) },
            { label: 'Equipo de Seguridad Utilizado', value: equipo_seguridad, onChange: (v: string) => setEquipoSeguridad(v) },
            { label: 'Causa Probable', value: causa_probable, onChange: (v: string) => setCausaProbable(v) },
            { label: 'Medidas Correctivas', value: medidas_correctivas, onChange: (v: string) => setMedidasCorrectivas(v) },
            { label: 'Firma del Supervisor', value: firma_supervisor, onChange: (v: string) => setFirmaSupervisor(v) },
            { label: 'Firma del Testigo', value: firma_testigo, onChange: (v: string) => setFirmaTestigo(v) },
            { label: 'Firma del Empleado', value: firma_empleado, onChange: (v: string) => setFirmaEmpleado(v) },
            { label: 'Fecha de Cierre', value: fecha_cierre, onChange: (v: string) => setFechaCierre(v) },
            { label: 'Prioridad', value: prioridad, onChange: (v: string) => setPrioridad(v) },
            { label: 'Estado', value: estado, onChange: (v: string) => setEstado(v) },
            { label: 'Asignado a', value: asignado_a, onChange: (v: string) => setAsignado(v) },
            { label: 'Reportado por', value: reportado_por, onChange: (v: string) => setReportado(v) }
          ].map(({ label, value, onChange }) => (
            <View key={label}>
              <Text style={{ ...appTheme.incidenteHeaderText, fontSize: 16, textAlign: 'left', alignSelf: 'flex-start', marginHorizontal: 5, marginTop: 5 }}>{label}</Text>
              <TextInput style={appTheme.incidenteInput} placeholder={`Ingrese ${label.toLowerCase()}`} value={String(value)} onChangeText={onChange} />
            </View>
          ))}

          {/* Pickers para imágenes específicas */}
    <View style={{ marginTop: 10 }}>
            <Text style={{ ...appTheme.title, fontSize: 18, textAlign: 'left', alignSelf: 'flex-start', marginHorizontal: 5 }}>Imagen Lugar</Text>
            {imagen_lugar ? <Image source={{ uri: `data:image/jpeg;base64,${imagen_lugar}` }} style={{ width: 180, height: 120 }} /> : null}
            <BtnTouch titulo="Seleccionar Imagen Lugar" color="blue" action={() => pickImageFor('imagen_lugar')} />

            <Text style={{ ...appTheme.title, fontSize: 18, textAlign: 'left', alignSelf: 'flex-start', marginHorizontal: 5, marginTop: 8 }}>Imagen Equipo</Text>
            {imagen_equipo ? <Image source={{ uri: `data:image/jpeg;base64,${imagen_equipo}` }} style={{ width: 180, height: 120 }} /> : null}
            <BtnTouch titulo="Seleccionar Imagen Equipo" color="blue" action={() => pickImageFor('imagen_equipo')} />

            <Text style={{ ...appTheme.title, fontSize: 18, textAlign: 'left', alignSelf: 'flex-start', marginHorizontal: 5, marginTop: 8 }}>Imagen Herida</Text>
            {imagen_herida ? <Image source={{ uri: `data:image/jpeg;base64,${imagen_herida}` }} style={{ width: 180, height: 120 }} /> : null}
            <BtnTouch titulo="Seleccionar Imagen Herida" color="blue" action={() => pickImageFor('imagen_herida')} />

            <Text style={{ ...appTheme.title, fontSize: 18, textAlign: 'left', alignSelf: 'flex-start', marginHorizontal: 5, marginTop: 8 }}>Croquis</Text>
            {croquis ? <Image source={{ uri: `data:image/jpeg;base64,${croquis}` }} style={{ width: 180, height: 120 }} /> : null}
            <BtnTouch titulo="Seleccionar Croquis" color="blue" action={() => pickImageFor('croquis')} />

            <Text style={{ ...appTheme.title, fontSize: 18, textAlign: 'left', alignSelf: 'flex-start', marginHorizontal: 5, marginTop: 8 }}>Informe Médico</Text>
            {informe_medico ? <Image source={{ uri: `data:image/jpeg;base64,${informe_medico}` }} style={{ width: 180, height: 120 }} /> : null}
            <BtnTouch titulo="Seleccionar Informe Médico" color="blue" action={() => pickImageFor('informe_medico')} />

            <Text style={{ ...appTheme.title, fontSize: 18, textAlign: 'left', alignSelf: 'flex-start', marginHorizontal: 5, marginTop: 8 }}>Reporte Supervisor</Text>
            {reporte_supervisor ? <Image source={{ uri: `data:image/jpeg;base64,${reporte_supervisor}` }} style={{ width: 180, height: 120 }} /> : null}
            <BtnTouch titulo="Seleccionar Reporte Supervisor" color="blue" action={() => pickImageFor('reporte_supervisor')} />
          </View>

          <BtnTouch titulo="Guardar incidente" color="violet" action={onSave} />
          <BtnTouch titulo="Regresar" color="violet" action={() => navigation.popToTop()} />
        </View>
      </View>
    </ScrollView>
  );
};
