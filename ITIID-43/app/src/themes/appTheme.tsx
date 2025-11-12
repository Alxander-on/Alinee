import { StyleSheet, TextInput } from "react-native";

export const appTheme = StyleSheet.create({
    marginGlobal: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        alignContent: "center"
    },
    container: {
        flex: 1,
        backgroundColor: '#fff'
    },
    title: {
        fontSize: 20,
        fontWeight: "bold",
        color: "black"
    },
    textInput: {
        justifyContent: "center",
        alignItems: "center",
        alignContent: "center",
        backgroundColor: "white",
        borderRadius: 10,
        textAlign: "center",
        fontWeight: "bold",
        height: 50,
        width: 280,
        margin: 5,
        borderWidth: 5,
        borderColor: "violet",
        color: "black"
    },
    avatar: {
        height: 140,
        width: 140,
        borderRadius: 100,
        borderWidth: 5,
        borderColor: "violet"
    },
    menuContainer:{
        alignItems: "center",
        marginHorizontal: 10,
        marginVertical: 10
    },
    menuBtn:{
        marginVertical: 10,
        borderWidth: 2,
        borderRadius: 10,
        width: 180,
        justifyContent: "center",
        borderColor: "violet"
    },
    textBtn:{
        fontSize: 20,
        color: "purple",
        fontWeight: "bold",
        textAlign: "center",
        backgroundColor: "white"
    }
    ,
    /* Empresa styles */
    empresaContainer: {
        flex: 1,
        backgroundColor: '#f6f8ff',
        padding: 12
    },
    empresaHeader: {
        backgroundColor: '#0a3d62',
        padding: 14,
        borderRadius: 10,
        marginBottom: 10
    },
    empresaHeaderText: {
        color: 'white',
        fontSize: 22,
        fontWeight: '700'
    },
    empresaCard: {
        backgroundColor: 'white',
        padding: 12,
        borderRadius: 12,
        marginVertical: 8,
        shadowColor: '#000',
        shadowOpacity: 0.06,
        shadowRadius: 8,
        elevation: 3
    },
    empresaInput: {
        backgroundColor: '#fff',
        borderRadius: 8,
        paddingHorizontal: 12,
        height: 48,
        marginVertical: 6,
        borderWidth: 1,
        borderColor: '#dfe6ee'
    },
    empresaButton: {
        backgroundColor: '#0a3d62',
        padding: 12,
        borderRadius: 10,
        alignItems: 'center',
        marginVertical: 8
    },

    /* Incidente styles */
    incidenteContainer: {
        flex: 1,
        backgroundColor: '#fff7f0',
        padding: 14
    },
    incidenteHeader: {
        backgroundColor: '#bf4f19',
        padding: 12,
        borderRadius: 10,
        marginBottom: 10
    },
    incidenteHeaderText: {
        color: 'white',
        fontSize: 20,
        fontWeight: '700'
    },
    incidenteCard: {
        backgroundColor: '#fff',
        padding: 12,
        borderRadius: 10,
        marginVertical: 8,
        borderLeftWidth: 6,
        borderLeftColor: '#bf4f19'
    },
    incidenteInput: {
        backgroundColor: '#fff',
        borderRadius: 8,
        paddingHorizontal: 12,
        height: 46,
        marginVertical: 6,
        borderWidth: 1,
        borderColor: '#f0d7c9'
    },
    incidenteButton: {
        backgroundColor: '#bf4f19',
        padding: 12,
        borderRadius: 10,
        alignItems: 'center',
        marginVertical: 8
    },

    /* DatosRandom styles */
    datosContainer: {
        flex: 1,
        backgroundColor: '#f0fff4',
        padding: 14
    },
    datosHeader: {
        backgroundColor: '#1b9c85',
        padding: 12,
        borderRadius: 10,
        marginBottom: 10
    },
    datosHeaderText: {
        color: 'white',
        fontSize: 20,
        fontWeight: '700'
    },
    datosCard: {
        backgroundColor: 'white',
        padding: 12,
        borderRadius: 10,
        marginVertical: 8,
        borderWidth: 1,
        borderColor: '#e6f4ef'
    },
    datosInput: {
        backgroundColor: '#fff',
        borderRadius: 8,
        paddingHorizontal: 12,
        height: 46,
        marginVertical: 6,
        borderWidth: 1,
        borderColor: '#d0efe6'
    },
    datosButton: {
        backgroundColor: '#1b9c85',
        padding: 12,
        borderRadius: 10,
        alignItems: 'center',
        marginVertical: 8
    }
});
