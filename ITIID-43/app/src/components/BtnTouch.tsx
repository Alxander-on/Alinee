import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity} from 'react-native';

interface Props {
    titulo: string;
    color: string;
    action: () => void;
    disabled?: boolean;
}

export const BtnTouch = ({ titulo, color, action, disabled = false }: Props) => {
    return (
        <TouchableOpacity
            style={[
                style.btn,
                { backgroundColor: color },
                disabled && { opacity: 0.7, backgroundColor: '#cccccc' }
            ]}
            onPress={action}
            disabled={disabled}
            activeOpacity={0.7}
        >
            <Text style={[
                style.text,
                disabled && { color: '#666666' }
            ]}>
                {titulo}
            </Text>
        </TouchableOpacity>
    );
}

const style = StyleSheet.create({
  btn: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
    minWidth: 220,
    height: 54,
    marginVertical: 8,
    paddingHorizontal: 24,
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 6,
    elevation: 6,
    backgroundColor: '#3b82f6', // color por defecto si no se pasa
    transform: [{ scale: 1 }],
  },
  text: {
    color: '#f8fafc',
    fontSize: 17,
    fontWeight: '800',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
    textShadowColor: 'rgba(0,0,0,0.25)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
});

