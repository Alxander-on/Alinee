import { createStackNavigator } from "@react-navigation/stack";
import { HomeEmpresa } from "../screens/empresa/HomeEmpresa";
import { FormEmpresa } from "../screens/empresa/FormEmpresa";
import { HomeIncidente } from "../screens/incidentes/HomeIncidente";
import { FormIncidente } from "../screens/incidentes/FormIncidente";
import { EmpresaResponse } from "../interfaces/empresaInterfaces";

export type RootStackParams = {
    HomeEmpresa:  undefined;
    FormEmpresa: EmpresaResponse | undefined;
    HomeIncidente: undefined;
    FormIncidente: any | undefined; // acepta params de incidente
}

export const EmpresaNavigator = () => {

    const Stack = createStackNavigator<RootStackParams>();

    return(
        <Stack.Navigator
            initialRouteName="HomeEmpresa"
            screenOptions={{
                headerMode: "float",
                headerShown: true,
                headerStyle: {
                    backgroundColor: '#0a154f',
                },
                headerTintColor: '#fff',
                headerTitleStyle: {
                    fontWeight: 'bold',
                },
            }}
        >
            <Stack.Screen
                name="HomeEmpresa"
                component={HomeEmpresa}
                options={{
                    title: "Lista de Empresas"
                }}
            />
            <Stack.Screen
                name="FormEmpresa"
                component={FormEmpresa}
                options={{
                    title: "Formulario de Empresa"
                }}
            />
            <Stack.Screen
                name="HomeIncidente"
                component={HomeIncidente}
                options={{
                    title: "Lista de Incidentes"
                }}
            />
            <Stack.Screen
                name="FormIncidente"
                component={FormIncidente}
                options={{
                    title: "Formulario de Incidente"
                }}
            />
        </Stack.Navigator>
    );
}