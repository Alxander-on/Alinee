import { createDrawerNavigator } from "@react-navigation/drawer";
import { useWindowDimensions } from "react-native";
import { DrawerMenu } from "../components/DrawerMenu";
import { EmpresaNavigator } from "./EmpresaNavigator";
import { IncidenteNavigator } from "./IncidenteNavigator";
import { DatosRandomNavigator } from "./DatosRandomNavigator";

export type RootDrawerNavigator = {
    EmpresaNavigator: undefined;
    IncidenteNavigator: undefined;
    DatosRandomNavigator: undefined;
}

export const DrawerNavigator = () => {
    const Drawer = createDrawerNavigator<RootDrawerNavigator>();
    const { width } = useWindowDimensions();

    return (
        <Drawer.Navigator
            initialRouteName="EmpresaNavigator"
            screenOptions={{
                headerShown: true,
                drawerType: width >= 768 ? "permanent" : "front",
                drawerPosition: "right",
                drawerStyle: {
                    backgroundColor: "rgba(255,72,208,0.3)",
                    width: width * 0.7
                }
            }}
            drawerContent={(props) => <DrawerMenu {...props} />}
        >
            <Drawer.Screen
                name="EmpresaNavigator"
                component={EmpresaNavigator}
                options={{
                    title: "Gestión de Empresas"
                }}
            />
            <Drawer.Screen
                name="IncidenteNavigator"
                component={IncidenteNavigator}
                options={{
                    title: "Incidentes Laborales"
                }}
            />
            <Drawer.Screen
                name="DatosRandomNavigator"
                component={DatosRandomNavigator}
                options={{
                    title: "Datos Random"
                }}
            />
        </Drawer.Navigator>
    );
}
