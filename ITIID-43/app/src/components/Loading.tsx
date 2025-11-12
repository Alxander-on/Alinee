import React from 'react';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';

interface Props {
    mensaje?: string;
}

export const Loading = ({ mensaje = 'Cargando...' }: Props) => {
    return (
        <View style={styles.activityContainer}>
            <ActivityIndicator 
                size={50}
                color="#2f759eff"
            />
            <Text style={styles.loadingText}>
                {mensaje}
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    activityContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.9)'
    },
    loadingText: {
        marginTop: 10,
        fontSize: 16,
        color: '#2f759eff'
    }
});